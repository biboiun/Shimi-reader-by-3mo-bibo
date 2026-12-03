package com.amobibo.shimi

import android.util.Base64
import android.webkit.JavascriptInterface
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.Executors

class ShimiBridge(
    private val activity: MainActivity,
    private val comicManager: ComicArchiveManager
) {
    private val executor = Executors.newCachedThreadPool()
    private val activeUploads = ConcurrentHashMap<String, File>()

    private fun resolveCallback(cbId: String, ok: Boolean, payload: JSONObject) {
        val jsonLiteral = JSONObject.quote(payload.toString())
        activity.runOnUiThread {
            activity.webView.evaluateJavascript(
                "window.__shimiNativeResolve && window.__shimiNativeResolve(${JSONObject.quote(cbId)}, $ok, $jsonLiteral);",
                null
            )
        }
    }

    @JavascriptInterface
    fun beginUpload(): String {
        val id = UUID.randomUUID().toString().replace("-", "")
        val tmp = File(activity.cacheDir, "shimi_up_$id.bin")
        activeUploads[id] = tmp
        return id
    }

    @JavascriptInterface
    fun appendUploadChunk(uploadId: String, base64Chunk: String): Boolean {
        val tmp = activeUploads[uploadId] ?: return false
        return try {
            val bytes = Base64.decode(base64Chunk, Base64.DEFAULT)
            FileOutputStream(tmp, true).use { it.write(bytes) }
            true
        } catch (_: Exception) {
            false
        }
    }

    @JavascriptInterface
    fun cancelUpload(uploadId: String) {
        activeUploads.remove(uploadId)?.delete()
    }

    @JavascriptInterface
    fun finishComicUpload(cbId: String, uploadId: String, fileName: String) {
        val tmp = activeUploads.remove(uploadId)
        if (tmp == null || !tmp.exists()) {
            resolveCallback(cbId, false, JSONObject().put("error", "تعذر استلام ملف الكوميكس."))
            return
        }
        executor.execute {
            val res = comicManager.openArchiveFile(tmp, fileName)
            resolveCallback(cbId, res.optBoolean("ok", false), res)
        }
    }

    @JavascriptInterface
    fun finishSaveUpload(cbId: String, uploadId: String, outName: String, mimeType: String) {
        val tmp = activeUploads.remove(uploadId)
        if (tmp == null || !tmp.exists()) {
            resolveCallback(cbId, false, JSONObject().put("error", "تعذر تجهيز الملف للحفظ."))
            return
        }
        activity.launchSaveDocumentFromFile(outName, mimeType, tmp) { result ->
            resolveCallback(cbId, true, result)
        }
    }

    @JavascriptInterface
    fun pickFolder(cbId: String) {
        activity.launchFolderPicker { result ->
            resolveCallback(cbId, true, result)
        }
    }

    @JavascriptInterface
    fun scanFolders(cbId: String, foldersJson: String) {
        executor.execute {
            try {
                val arr = JSONArray(foldersJson)
                val result = activity.scanSafFolders(arr)
                resolveCallback(cbId, true, result)
            } catch (e: Exception) {
                resolveCallback(cbId, false, JSONObject().put("error", e.message ?: "Scan failed"))
            }
        }
    }

    @JavascriptInterface
    fun closeComic(sessionId: String) {
        executor.execute {
            comicManager.closeSession(sessionId)
        }
    }

    @JavascriptInterface
    fun translateText(cbId: String, text: String, targetLang: String) {
        executor.execute {
            val res = OnlineApiHelper.translateText(text, targetLang)
            resolveCallback(cbId, true, res)
        }
    }

    @JavascriptInterface
    fun fetchGenres(cbId: String, query: String, bookType: String) {
        executor.execute {
            val res = OnlineApiHelper.fetchGenres(query, bookType)
            resolveCallback(cbId, true, res)
        }
    }

    @JavascriptInterface
    fun openUrl(url: String) {
        activity.openExternalUrl(url)
    }

    @JavascriptInterface
    fun installApkUpdate(cbId: String, apkUrl: String, tag: String) {
        activity.installApkUpdate(apkUrl, tag) { res ->
            resolveCallback(cbId, true, res)
        }
    }

    @JavascriptInterface
    fun ttsSpeak(text: String, lang: String, rate: Double) {
        activity.speakText(text, lang, rate.toFloat())
    }

    @JavascriptInterface
    fun ttsStop() {
        activity.stopSpeaking()
    }

    @JavascriptInterface
    fun setKeepScreenOn(enabled: Boolean) {
        activity.setKeepScreenOn(enabled)
    }

    @JavascriptInterface
    fun setSystemTheme(theme: String) {
        activity.applySystemBarsTheme(theme)
    }

    @JavascriptInterface
    fun setImmersiveMode(enabled: Boolean) {
        activity.setImmersiveMode(enabled)
    }

    @JavascriptInterface
    fun getDeviceType(): String {
        return activity.getDeviceType()
    }

    fun cleanupTempUploads() {
        for (f in activeUploads.values) {
            try { f.delete() } catch (_: Exception) {}
        }
        activeUploads.clear()
    }
}
