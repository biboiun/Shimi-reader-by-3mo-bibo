package com.amobibo.shimi

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ComponentCallbacks2
import android.content.Intent
import android.content.pm.ActivityInfo
import android.content.res.Configuration
import android.graphics.Color
import android.media.AudioAttributes
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.OpenableColumns
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.Toast
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.documentfile.provider.DocumentFile
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.webkit.WebViewAssetLoader
import androidx.window.layout.FoldingFeature
import androidx.window.layout.WindowInfoTracker
import kotlinx.coroutines.launch
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileOutputStream
import java.util.Locale
import java.util.concurrent.TimeUnit

class MainActivity : AppCompatActivity() {

    lateinit var webView: WebView
        private set

    private lateinit var rootContainer: FrameLayout
    private lateinit var comicManager: ComicArchiveManager
    private lateinit var bridge: ShimiBridge
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var lastTtsUtteranceId: String? = null
    private var pendingTtsRequest: Triple<String, String, Float>? = null
    private var hasFoldingFeature = false

    private var pendingFolderCallback: ((JSONObject) -> Unit)? = null
    private var pendingSaveCallback: ((JSONObject) -> Unit)? = null
    private var pendingSaveTempFile: File? = null
    private var pendingApkInstallFile: File? = null
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null
    private var pendingExternalUri: Uri? = null
    private var pageLoaded = false
    private var isImmersive = false

    private val supportedExts = listOf(".pdf", ".epub", ".cbr", ".cbz")

    // Enables <input type="file"> (Add Book, Add Volume, Cover Image, Restore JSON, Converter)
    private val fileChooserLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val cb = fileChooserCallback
        fileChooserCallback = null
        if (cb == null) return@registerForActivityResult

        if (result.resultCode != Activity.RESULT_OK || result.data == null) {
            cb.onReceiveValue(null)
            return@registerForActivityResult
        }

        val data = result.data!!
        val uris = mutableListOf<Uri>()
        val clip = data.clipData
        if (clip != null) {
            for (i in 0 until clip.itemCount) {
                clip.getItemAt(i)?.uri?.let { uris.add(it) }
            }
        } else {
            data.data?.let { uris.add(it) }
        }
        cb.onReceiveValue(if (uris.isNotEmpty()) uris.toTypedArray() else null)
    }

    private val pickTreeLauncher = registerForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        val cb = pendingFolderCallback
        pendingFolderCallback = null
        if (uri == null) {
            cb?.invoke(JSONObject().put("ok", false).put("cancelled", true).put("files", JSONArray()))
            return@registerForActivityResult
        }
        try {
            contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
        } catch (_: Exception) {
        }
        Thread {
            val rootDoc = DocumentFile.fromTreeUri(this, uri)
            val files = JSONArray()
            if (rootDoc != null && rootDoc.isDirectory) {
                val rootName = rootDoc.name ?: "سلسلة"
                walkDocumentTree(rootDoc, uri.toString(), "", rootName, files)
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
        val tmpFile = pendingSaveTempFile
        pendingSaveCallback = null
        pendingSaveTempFile = null
        if (uri == null || tmpFile == null || !tmpFile.exists()) {
            try { tmpFile?.delete() } catch (_: Exception) {}
            cb?.invoke(JSONObject().put("ok", false).put("cancelled", true))
            return@registerForActivityResult
        }
        Thread {
            try {
                contentResolver.openOutputStream(uri)?.use { out ->
                    tmpFile.inputStream().use { inp -> inp.copyTo(out) }
                }
                cb?.invoke(JSONObject().put("ok", true).put("cancelled", false).put("path", getDisplayName(uri)))
            } catch (e: Exception) {
                cb?.invoke(JSONObject().put("ok", false).put("error", e.message ?: "Save failed"))
            } finally {
                try { tmpFile.delete() } catch (_: Exception) {}
            }
        }.start()
    }

    private val installPermissionLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        val apkFile = pendingApkInstallFile
        pendingApkInstallFile = null
        if (apkFile != null && apkFile.exists() && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && packageManager.canRequestPackageInstalls()) {
            launchApkInstaller(apkFile)
        }
    }

    fun installApkUpdate(apkUrl: String, tag: String, callback: (JSONObject) -> Unit) {
        val allowed = apkUrl.startsWith("https://github.com/biboiun/Shimi-reader-by-3mo-bibo/") ||
            apkUrl.startsWith("https://objects.githubusercontent.com/") ||
            apkUrl.startsWith("https://release-assets.githubusercontent.com/")
        if (!allowed) {
            callback(JSONObject().put("ok", false).put("error", "رابط التحديث غير صالح."))
            return
        }
        Thread {
            try {
                val updatesDir = File(cacheDir, "updates").apply { mkdirs() }
                val safeTag = tag.replace(Regex("[^A-Za-z0-9._-]+"), "_")
                val apkFile = File(updatesDir, "Shimi-$safeTag.apk")
                val client = OkHttpClient.Builder()
                    .connectTimeout(20, TimeUnit.SECONDS)
                    .readTimeout(120, TimeUnit.SECONDS)
                    .followRedirects(true)
                    .followSslRedirects(true)
                    .build()
                val req = Request.Builder()
                    .url(apkUrl)
                    .header("User-Agent", "Shimi-Android-Updater/0.3.6")
                    .build()
                client.newCall(req).execute().use { resp ->
                    if (!resp.isSuccessful) {
                        callback(JSONObject().put("ok", false).put("error", "HTTP ${resp.code}"))
                        return@Thread
                    }
                    val body = resp.body ?: run {
                        callback(JSONObject().put("ok", false).put("error", "Empty APK response"))
                        return@Thread
                    }
                    FileOutputStream(apkFile).use { out ->
                        body.byteStream().copyTo(out)
                    }
                }

                runOnUiThread {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                        pendingApkInstallFile = apkFile
                        Toast.makeText(this, "فعّل السماح بتثبيت التطبيقات من هذا المصدر لإكمال التحديث", Toast.LENGTH_LONG).show()
                        val intent = Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:$packageName"))
                        installPermissionLauncher.launch(intent)
                        callback(JSONObject().put("ok", true).put("needsPermission", true))
                    } else {
                        launchApkInstaller(apkFile)
                        callback(JSONObject().put("ok", true).put("installing", true))
                    }
                }
            } catch (e: Exception) {
                callback(JSONObject().put("ok", false).put("error", e.message ?: "Download failed"))
            }
        }.start()
    }

    private fun launchApkInstaller(apkFile: File) {
        try {
            val contentUri = FileProvider.getUriForFile(this, "${packageName}.fileprovider", apkFile)
            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(contentUri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(intent)
        } catch (e: Exception) {
            Toast.makeText(this, "تعذر فتح مثبّت التحديث: ${e.message}", Toast.LENGTH_LONG).show()
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        applyDeviceOrientationPolicy()
        comicManager = ComicArchiveManager(cacheDir)
        initTts()

        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#e8e0d2"))
        }
        webView = WebView(this)
        rootContainer.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(rootContainer)

        // Apply safe system-bar + notch/cutout insets on the parent FrameLayout
        // (WebView ignores View.setPadding() directly on MIUI / HyperOS / Android 14-15)
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { v, insets ->
            val safe = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            if (isImmersive) {
                v.setPadding(0, 0, 0, 0)
            } else {
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom)
            }
            insets
        }
        ViewCompat.requestApplyInsets(rootContainer)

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

        bridge = ShimiBridge(this, comicManager)
        webView.addJavascriptInterface(bridge, "ShimiAndroid")

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                fileChooserCallback?.onReceiveValue(null)
                fileChooserCallback = filePathCallback
                return try {
                    val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                        if (fileChooserParams?.mode == FileChooserParams.MODE_OPEN_MULTIPLE) {
                            putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                        }
                    }
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: Exception) {
                    fileChooserCallback?.onReceiveValue(null)
                    fileChooserCallback = null
                    false
                }
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                val url = request.url
                if (url.host == "appassets.androidplatform.net") {
                    if (url.path == "/comic-page") {
                        val sid = url.getQueryParameter("session") ?: ""
                        val idx = url.getQueryParameter("index")?.toIntOrNull() ?: -1
                        val page = comicManager.readPage(sid, idx)
                            ?: return WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                        val headers = mapOf("Cache-Control" to "private, max-age=3600")
                        return WebResourceResponse(page.mime, null, 200, "OK", headers, ByteArrayInputStream(page.bytes))
                    }

                    // Zero-copy binary streaming of SAF content:// URIs directly to fetch()
                    if (url.path == "/local-file") {
                        val uriParam = url.getQueryParameter("uri") ?: ""
                        return try {
                            val stream = contentResolver.openInputStream(Uri.parse(uriParam))
                                ?: return WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                            val headers = mapOf("Cache-Control" to "no-store")
                            WebResourceResponse("application/octet-stream", null, 200, "OK", headers, stream)
                        } catch (_: Exception) {
                            WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                        }
                    }
                }

                val resp = assetLoader.shouldInterceptRequest(url) ?: return null
                // Ensure strict MIME types for JS/CSS/HTML on Android 8–9 so PDF.js worker loads reliably
                val pathLower = (url.path ?: "").lowercase()
                val fixedMime = when {
                    pathLower.endsWith(".js") || pathLower.endsWith(".mjs") -> "application/javascript"
                    pathLower.endsWith(".css") -> "text/css"
                    pathLower.endsWith(".html") -> "text/html"
                    pathLower.endsWith(".svg") -> "image/svg+xml"
                    pathLower.endsWith(".json") -> "application/json"
                    pathLower.endsWith(".woff2") -> "font/woff2"
                    else -> resp.mimeType
                }
                if (fixedMime != null && fixedMime != resp.mimeType) {
                    resp.mimeType = fixedMime
                }
                return resp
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
                        if (folding != null && !hasFoldingFeature) {
                            hasFoldingFeature = true
                            applyDeviceOrientationPolicy()
                        }
                        notifyDeviceTypeToWeb()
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

    // Stores folderPath as "rootTreeUri||sub/path" so nested folders re-scan safely via SAF
    private fun walkDocumentTree(
        dir: DocumentFile,
        rootTreeUri: String,
        relPath: String,
        folderLabel: String,
        out: JSONArray
    ) {
        val folderToken = if (relPath.isEmpty()) rootTreeUri else "$rootTreeUri||$relPath"
        for (child in dir.listFiles()) {
            if (child.isDirectory) {
                val subName = child.name ?: continue
                if (subName.startsWith(".")) continue
                val nextRel = if (relPath.isEmpty()) subName else "$relPath/$subName"
                walkDocumentTree(child, rootTreeUri, nextRel, "$folderLabel / $subName", out)
            } else if (child.isFile) {
                val fn = child.name ?: continue
                if (supportedExts.any { fn.lowercase().endsWith(it) }) {
                    out.put(
                        JSONObject()
                            .put("token", child.uri.toString())
                            .put("name", fn)
                            .put("folder", folderLabel)
                            .put("folderPath", folderToken)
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
            val rawPath = item.optString("folderPath")
            val label = item.optString("folderName")
            if (rawPath.isEmpty()) continue
            try {
                val parts = rawPath.split("||", limit = 2)
                val treeUri = Uri.parse(parts[0])
                val subPath = if (parts.size > 1) parts[1] else ""
                var doc = DocumentFile.fromTreeUri(this, treeUri) ?: continue
                if (subPath.isNotEmpty()) {
                    var valid = true
                    for (seg in subPath.split("/").filter { it.isNotEmpty() }) {
                        val next = doc.findFile(seg)
                        if (next == null || !next.isDirectory) {
                            valid = false
                            break
                        }
                        doc = next
                    }
                    if (!valid) continue
                }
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
                                    .put("folderPath", rawPath)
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

    fun launchFolderPicker(callback: (JSONObject) -> Unit) {
        runOnUiThread {
            pendingFolderCallback = callback
            pickTreeLauncher.launch(null)
        }
    }

    fun launchSaveDocumentFromFile(
        outName: String,
        @Suppress("UNUSED_PARAMETER") mimeType: String,
        tempFile: File,
        callback: (JSONObject) -> Unit
    ) {
        runOnUiThread {
            pendingSaveCallback = callback
            pendingSaveTempFile = tempFile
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

    fun getDeviceType(): String {
        val sw = resources.configuration.smallestScreenWidthDp
        return when {
            hasFoldingFeature -> if (sw >= 600) "foldable-open" else "foldable-closed"
            sw >= 600 -> "tablet"
            else -> "phone"
        }
    }

    private fun applyDeviceOrientationPolicy() {
        val devType = getDeviceType()
        requestedOrientation = when (devType) {
            "phone" -> ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
            "tablet" -> ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
            else -> ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED // Foldables adapt automatically
        }
    }

    private fun notifyDeviceTypeToWeb() {
        if (!pageLoaded) return
        val devType = getDeviceType()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.onDeviceTypeChange && window.onDeviceTypeChange(${JSONObject.quote(devType)});",
                null
            )
        }
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        applyDeviceOrientationPolicy()
        notifyDeviceTypeToWeb()
    }

    private fun initTts(enginePackage: String? = null) {
        try {
            tts?.shutdown()
        } catch (_: Exception) {}
        ttsReady = false
        val listener = TextToSpeech.OnInitListener { status ->
            if (status == TextToSpeech.SUCCESS) {
                ttsReady = true
                try {
                    tts?.setAudioAttributes(
                        AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_MEDIA)
                            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                            .build()
                    )
                } catch (_: Exception) {}
                tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                    override fun onStart(utteranceId: String?) {}
                    override fun onDone(utteranceId: String?) {
                        if (utteranceId != null && utteranceId == lastTtsUtteranceId) {
                            runOnUiThread {
                                webView.evaluateJavascript("window.__shimiNativeTtsDone && window.__shimiNativeTtsDone();", null)
                            }
                        }
                    }
                    @Deprecated("Deprecated in Java")
                    override fun onError(utteranceId: String?) {}
                })
                pendingTtsRequest?.let { (pText, pLang, pRate) ->
                    pendingTtsRequest = null
                    speakText(pText, pLang, pRate)
                }
            } else if (enginePackage == null) {
                // Fallback explicitly to Google Speech Services on Xiaomi/MIUI devices
                runOnUiThread { initTts("com.google.android.tts") }
            } else {
                runOnUiThread {
                    if (pendingTtsRequest != null) {
                        pendingTtsRequest = null
                        Toast.makeText(
                            this,
                            "لم يتم العثور على محرك القراءة الصوتية (فعّل Google Speech Services من الإعدادات)",
                            Toast.LENGTH_LONG
                        ).show()
                    }
                }
            }
        }
        tts = if (enginePackage != null) TextToSpeech(this, listener, enginePackage) else TextToSpeech(this, listener)
    }

    private fun selectBestTtsLocale(engine: TextToSpeech, lang: String) {
        val candidates = if (lang.startsWith("ar")) {
            listOf(Locale("ar", "EG"), Locale("ar", "SA"), Locale("ar"))
        } else {
            listOf(Locale.US, Locale.UK, Locale.ENGLISH)
        }
        for (loc in candidates) {
            val res = engine.setLanguage(loc)
            if (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED) {
                return
            }
        }
        // Fallback to default device locale so speech still attempts playback
        engine.setLanguage(Locale.getDefault())
    }

    private fun splitForTts(text: String, maxChunk: Int = 1400): List<String> {
        val clean = text.replace(Regex("\\s+"), " ").trim()
        if (clean.length <= maxChunk) return if (clean.isEmpty()) emptyList() else listOf(clean)
        val chunks = mutableListOf<String>()
        var start = 0
        while (start < clean.length) {
            var end = minOf(start + maxChunk, clean.length)
            if (end < clean.length) {
                val breakPos = clean.lastIndexOfAny(charArrayOf('.', '!', '?', '؟', '،', '\n', ' '), end)
                if (breakPos > start + 200) end = breakPos + 1
            }
            val part = clean.substring(start, end).trim()
            if (part.isNotEmpty()) chunks.add(part)
            start = end
        }
        return chunks
    }

    fun speakText(text: String, lang: String, rate: Float) {
        runOnUiThread {
            val engine = tts
            if (!ttsReady || engine == null) {
                pendingTtsRequest = Triple(text, lang, rate)
                initTts()
                return@runOnUiThread
            }
            val chunks = splitForTts(text)
            if (chunks.isEmpty()) return@runOnUiThread
            selectBestTtsLocale(engine, lang)
            engine.setSpeechRate(rate.coerceIn(0.5f, 2.5f))
            val baseId = "shimi_tts_${System.currentTimeMillis()}"
            lastTtsUtteranceId = "${baseId}_${chunks.size - 1}"
            val params = Bundle().apply {
                putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, AudioManager.STREAM_MUSIC)
                putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f)
            }
            var anyError = false
            chunks.forEachIndexed { idx, chunk ->
                val mode = if (idx == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD
                val res = engine.speak(chunk, mode, params, "${baseId}_$idx")
                if (res == TextToSpeech.ERROR) anyError = true
            }
            if (anyError) {
                Toast.makeText(this, "تعذر تشغيل الصوت — تأكد من تثبيت بيانات لغة النطق في إعدادات الهاتف", Toast.LENGTH_LONG).show()
            }
        }
    }

    fun stopSpeaking() {
        runOnUiThread {
            pendingTtsRequest = null
            lastTtsUtteranceId = null
            tts?.stop()
        }
    }

    fun setKeepScreenOn(enabled: Boolean) {
        runOnUiThread {
            if (enabled) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        }
    }

    fun setImmersiveMode(enabled: Boolean) {
        runOnUiThread {
            isImmersive = enabled
            val ctrl = WindowInsetsControllerCompat(window, window.decorView)
            ctrl.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            if (enabled) {
                ctrl.hide(WindowInsetsCompat.Type.systemBars())
            } else {
                ctrl.show(WindowInsetsCompat.Type.systemBars())
            }
            ViewCompat.requestApplyInsets(rootContainer)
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
            if (::rootContainer.isInitialized) {
                rootContainer.setBackgroundColor(bgColor)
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

    override fun onTrimMemory(level: Int) {
        super.onTrimMemory(level)
        if (level >= ComponentCallbacks2.TRIM_MEMORY_RUNNING_LOW) {
            runOnUiThread {
                try { webView.clearCache(false) } catch (_: Exception) {}
            }
        }
    }

    override fun onDestroy() {
        bridge.cleanupTempUploads()
        comicManager.closeAll()
        tts?.shutdown()
        super.onDestroy()
    }
}
