package com.amobibo.shimi

import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.provider.OpenableColumns
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.view.WindowManager
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowInsetsControllerCompat
import androidx.documentfile.provider.DocumentFile
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.webkit.WebViewAssetLoader
import androidx.window.layout.FoldingFeature
import androidx.window.layout.WindowInfoTracker
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.util.Locale

class MainActivity : AppCompatActivity() {

    lateinit var webView: WebView
        private set

    private lateinit var comicManager: ComicArchiveManager
    private var tts: TextToSpeech? = null
    private var ttsReady = false

    private var pendingFolderCallback: ((JSONObject) -> Unit)? = null
    private var pendingSaveCallback: ((JSONObject) -> Unit)? = null
    private var pendingSaveBytes: ByteArray? = null
    private var pendingExternalUri: Uri? = null
    private var pageLoaded = false

    private val supportedExts = listOf(".pdf", ".epub", ".cbr", ".cbz")

    private val pickTreeLauncher = registerForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        val cb = pendingFolderCallback
        pendingFolderCallback = null
        if (uri == null) {
            cb?.invoke(JSONObject().put("ok", false).put("cancelled", true).put("files", JSONArray()))
            return@registerForActivityResult
        }
        try {
            val flags = Intent.FLAG_GRANT_READ_URI_PERMISSION
            contentResolver.takePersistableUriPermission(uri, flags)
        } catch (_: Exception) {
        }
        Thread {
            val rootDoc = DocumentFile.fromTreeUri(this, uri)
            val files = JSONArray()
            if (rootDoc != null && rootDoc.isDirectory) {
                val rootName = rootDoc.name ?: "سلسلة"
                walkDocumentTree(rootDoc, rootName, files)
            }
            cb?.invoke(
                JSONObject()
                    .put("ok", true)
                    .put("cancelled", false)
                    .put("rootPath", uri.toString())
                    .put("files", files)
            )
        }.start()
    }

    private val createDocLauncher = registerForActivityResult(ActivityResultContracts.CreateDocument("*/*")) { uri ->
        val cb = pendingSaveCallback
        val bytes = pendingSaveBytes
        pendingSaveCallback = null
        pendingSaveBytes = null
        if (uri == null || bytes == null) {
            cb?.invoke(JSONObject().put("ok", false).put("cancelled", true))
            return@registerForActivityResult
        }
        Thread {
            try {
                contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                cb?.invoke(JSONObject().put("ok", true).put("cancelled", false).put("path", getDisplayName(uri)))
            } catch (e: Exception) {
                cb?.invoke(JSONObject().put("ok", false).put("error", e.message ?: "Save failed"))
            }
        }.start()
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        comicManager = ComicArchiveManager(cacheDir)
        initTts()

        webView = WebView(this)
        setContentView(webView)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = false
            allowContentAccess = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            mediaPlaybackRequiresUserGesture = false
            builtInZoomControls = false
            displayZoomControls = false
        }

        webView.addJavascriptInterface(ShimiBridge(this, comicManager), "ShimiAndroid")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                val url = request.url
                if (url.host == "appassets.androidplatform.net" && url.path == "/comic-page") {
                    val sid = url.getQueryParameter("session") ?: ""
                    val idx = url.getQueryParameter("index")?.toIntOrNull() ?: -1
                    val page = comicManager.readPage(sid, idx) ?: return WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                    val headers = mapOf("Cache-Control" to "private, max-age=3600")
                    return WebResourceResponse(page.mime, null, 200, "OK", headers, ByteArrayInputStream(page.bytes))
                }
                return assetLoader.shouldInterceptRequest(url)
            }

            override fun onPageFinished(view: WebView, url: String) {
                super.onPageFinished(view, url)
                pageLoaded = true
                pendingExternalUri?.let {
                    pendingExternalUri = null
                    dispatchExternalFile(it)
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript("window.__shimiHandleBack ? window.__shimiHandleBack() : false;") { result ->
                    if (result != "true") {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                        isEnabled = true
                    }
                }
            }
        })

        observeFoldablePosture()
        handleViewIntent(intent)
        webView.loadUrl("https://appassets.androidplatform.net/assets/web/index.html")
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleViewIntent(intent)
    }

    private fun handleViewIntent(intent: Intent?) {
        if (intent?.action == Intent.ACTION_VIEW) {
            val uri = intent.data ?: return
            if (pageLoaded) dispatchExternalFile(uri)
            else pendingExternalUri = uri
        }
    }

    private fun dispatchExternalFile(uri: Uri) {
        val name = getDisplayName(uri)
        val size = getFileSize(uri)
        val payload = JSONObject()
            .put("token", uri.toString())
            .put("name", name)
            .put("size", size)
        runOnUiThread {
            webView.evaluateJavascript("window.onOpenExternalFile && window.onOpenExternalFile($payload);", null)
        }
    }

    private fun observeFoldablePosture() {
        lifecycleScope.launch {
            lifecycle.repeatOnLifecycle(Lifecycle.State.STARTED) {
                WindowInfoTracker.getOrCreate(this@MainActivity)
                    .windowLayoutInfo(this@MainActivity)
                    .collect { layoutInfo ->
                        val folding = layoutInfo.displayFeatures.filterIsInstance<FoldingFeature>().firstOrNull()
                        val density = resources.displayMetrics.density
                        val payload = JSONObject()
                        if (folding == null) {
                            payload.put("posture", "flat").put("hingeWidth", 0)
                        } else {
                            val posture = when {
                                folding.state == FoldingFeature.State.HALF_OPENED &&
                                    folding.orientation == FoldingFeature.Orientation.VERTICAL -> "book"
                                folding.state == FoldingFeature.State.HALF_OPENED &&
                                    folding.orientation == FoldingFeature.Orientation.HORIZONTAL -> "tabletop"
                                else -> "flat"
                            }
                            val hingePx = if (folding.orientation == FoldingFeature.Orientation.VERTICAL) {
                                (folding.bounds.width() / density).toInt()
                            } else {
                                (folding.bounds.height() / density).toInt()
                            }
                            payload.put("posture", posture).put("hingeWidth", hingePx)
                        }
                        webView.evaluateJavascript("window.onFoldStateChange && window.onFoldStateChange($payload);", null)
                    }
            }
        }
    }

    private fun walkDocumentTree(dir: DocumentFile, folderLabel: String, out: JSONArray, isRoot: Boolean = true) {
        for (child in dir.listFiles()) {
            if (child.isDirectory) {
                val subName = child.name ?: continue
                if (subName.startsWith(".")) continue
                val subLabel = "$folderLabel / $subName"
                walkDocumentTree(child, subLabel, out, isRoot = false)
            } else if (child.isFile) {
                val fn = child.name ?: continue
                if (supportedExts.any { fn.lowercase().endsWith(it) }) {
                    out.put(
                        JSONObject()
                            .put("token", child.uri.toString())
                            .put("name", fn)
                            .put("folder", folderLabel)
                            .put("folderPath", dir.uri.toString())
                            .put("size", child.length())
                    )
                }
            }
        }
    }

    fun scanSafFolders(folders: JSONArray): JSONObject {
        val found = JSONArray()
        for (i in 0 until folders.length()) {
            val item = folders.optJSONObject(i) ?: continue
            val uriStr = item.optString("folderPath")
            val label = item.optString("folderName")
            if (uriStr.isEmpty()) continue
            try {
                val doc = DocumentFile.fromTreeUri(this, Uri.parse(uriStr)) ?: continue
                if (!doc.isDirectory) continue
                for (child in doc.listFiles()) {
                    if (child.isFile) {
                        val fn = child.name ?: continue
                        if (supportedExts.any { fn.lowercase().endsWith(it) }) {
                            found.put(
                                JSONObject()
                                    .put("token", child.uri.toString())
                                    .put("name", fn)
                                    .put("folder", label.ifEmpty { doc.name ?: "سلسلة" })
                                    .put("folderPath", uriStr)
                                    .put("size", child.length())
                            )
                        }
                    }
                }
            } catch (_: Exception) {
            }
        }
        return JSONObject().put("ok", true).put("files", found)
    }

    fun readUriBytes(uriStr: String): ByteArray {
        val uri = Uri.parse(uriStr)
        return contentResolver.openInputStream(uri)?.use { it.readBytes() } ?: ByteArray(0)
    }

    fun launchFolderPicker(callback: (JSONObject) -> Unit) {
        runOnUiThread {
            pendingFolderCallback = callback
            pickTreeLauncher.launch(null)
        }
    }

    fun launchSaveDocument(outName: String, @Suppress("UNUSED_PARAMETER") mimeType: String, bytes: ByteArray, callback: (JSONObject) -> Unit) {
        runOnUiThread {
            pendingSaveCallback = callback
            pendingSaveBytes = bytes
            createDocLauncher.launch(outName)
        }
    }

    fun openExternalUrl(url: String) {
        if (!url.startsWith("https://") && !url.startsWith("http://")) return
        runOnUiThread {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            } catch (_: Exception) {
            }
        }
    }

    private fun initTts() {
        tts = TextToSpeech(this) { status ->
            ttsReady = (status == TextToSpeech.SUCCESS)
            tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                override fun onStart(utteranceId: String?) {}
                override fun onDone(utteranceId: String?) {
                    runOnUiThread {
                        webView.evaluateJavascript("window.__shimiNativeTtsDone && window.__shimiNativeTtsDone();", null)
                    }
                }
                @Deprecated("Deprecated in Java")
                override fun onError(utteranceId: String?) {}
            })
        }
    }

    fun speakText(text: String, lang: String, rate: Float) {
        if (!ttsReady) return
        runOnUiThread {
            val locale = if (lang.startsWith("ar")) Locale("ar") else Locale.US
            tts?.language = locale
            tts?.setSpeechRate(rate.coerceIn(0.5f, 2.5f))
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "shimi_tts_${System.currentTimeMillis()}")
        }
    }

    fun stopSpeaking() {
        runOnUiThread {
            tts?.stop()
        }
    }

    fun setKeepScreenOn(enabled: Boolean) {
        runOnUiThread {
            if (enabled) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        }
    }

    fun applySystemBarsTheme(theme: String) {
        runOnUiThread {
            val (bgColor, isLight) = when (theme) {
                "light" -> Color.parseColor("#eef1f5") to true
                "dark" -> Color.parseColor("#121417") to false
                "amoled" -> Color.parseColor("#000000") to false
                else -> Color.parseColor("#e8e0d2") to true
            }
            window.statusBarColor = bgColor
            window.navigationBarColor = bgColor
            val ctrl = WindowInsetsControllerCompat(window, window.decorView)
            ctrl.isAppearanceLightStatusBars = isLight
            ctrl.isAppearanceLightNavigationBars = isLight
        }
    }

    private fun getDisplayName(uri: Uri): String {
        contentResolver.query(uri, null, null, null, null)?.use { cursor ->
            val idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
            if (idx >= 0 && cursor.moveToFirst()) return cursor.getString(idx) ?: "book"
        }
        return uri.lastPathSegment ?: "book"
    }

    private fun getFileSize(uri: Uri): Long {
        contentResolver.query(uri, null, null, null, null)?.use { cursor ->
            val idx = cursor.getColumnIndex(OpenableColumns.SIZE)
            if (idx >= 0 && cursor.moveToFirst()) return cursor.getLong(idx)
        }
        return 0L
    }

    override fun onDestroy() {
        comicManager.closeAll()
        tts?.shutdown()
        super.onDestroy()
    }
}
