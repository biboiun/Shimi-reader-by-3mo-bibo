package com.amobibo.shimi

import android.util.Base64
import android.webkit.JavascriptInterface
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.Executors

class ShimiBridge(
    private val activity: MainActivity,
    private val comicManager: ComicArchiveManager
) {
    private val executor = Executors.newCachedThreadPool()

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
    fun readLocalFileBase64(cbId: String, tokenUri: String) {
        executor.execute {
            try {
                val bytes = activity.readUriBytes(tokenUri)
                val b64 = Base64.encodeToString(bytes, Base64.NO_WRAP)
                resolveCallback(cbId, true, JSONObject().put("base64", b64))
            } catch (e: Exception) {
                resolveCallback(cbId, false, JSONObject().put("error", e.message ?: "Read failed"))
            }
        }
    }

    @JavascriptInterface
    fun saveFileBase64(cbId: String, outName: String, base64Data: String, mimeType: String) {
        val bytes = Base64.decode(base64Data, Base64.DEFAULT)
        activity.launchSaveDocument(outName, mimeType, bytes) { result ->
            resolveCallback(cbId, true, result)
        }
    }

    @JavascriptInterface
    fun openComicBase64(cbId: String, fileName: String, base64Data: String) {
        executor.execute {
            try {
                val raw = Base64.decode(base64Data, Base64.DEFAULT)
                val res = comicManager.openArchive(raw, fileName)
                resolveCallback(cbId, res.optBoolean("ok", false), res)
            } catch (e: Exception) {
                resolveCallback(cbId, false, JSONObject().put("error", e.message ?: "Comic open failed"))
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
    fun ttsSpeak(text: String, lang: String, rate: Float) {
        activity.speakText(text, lang, rate)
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
}
