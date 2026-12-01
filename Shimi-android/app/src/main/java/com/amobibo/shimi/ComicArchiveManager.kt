package com.amobibo.shimi

import net.sf.sevenzipjbinding.ExtractOperationResult
import net.sf.sevenzipjbinding.IInArchive
import net.sf.sevenzipjbinding.PropID
import net.sf.sevenzipjbinding.SevenZip
import net.sf.sevenzipjbinding.impl.RandomAccessFileInStream
import org.json.JSONArray
import org.json.JSONObject
import org.w3c.dom.Element
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.RandomAccessFile
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import javax.xml.parsers.DocumentBuilderFactory

data class ComicPageResult(val bytes: ByteArray, val mime: String)

class ComicArchiveManager(private val cacheDir: File) {

    private data class ComicSession(
        val tempFile: File,
        val pages: List<String>, // Archive internal paths
        val createdAt: Long = System.currentTimeMillis()
    )

    private val sessions = ConcurrentHashMap<String, ComicSession>()
    private val imageExts = listOf(".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif")
    private val naturalRegex = Regex("(\\d+|\\D+)")

    private fun naturalCompare(a: String, b: String): Int {
        val partsA = naturalRegex.findAll(a).map { it.value }.toList()
        val partsB = naturalRegex.findAll(b).map { it.value }.toList()
        val len = minOf(partsA.size, partsB.size)
        for (i in 0 until len) {
            val pa = partsA[i]
            val pb = partsB[i]
            val na = pa.toLongOrNull()
            val nb = pb.toLongOrNull()
            val cmp = if (na != null && nb != null) na.compareTo(nb) else pa.lowercase().compareTo(pb.lowercase())
            if (cmp != 0) return cmp
        }
        return partsA.size.compareTo(partsB.size)
    }

    private fun isValidComicImage(path: String): Boolean {
        val norm = path.replace("\\", "/")
        val parts = norm.split("/").filter { it.isNotEmpty() }
        if (parts.isEmpty()) return false
        if (parts.any { it == "__MACOSX" || it.startsWith(".") }) return false
        val name = parts.last().lowercase()
        if (name == "thumbs.db" || name == "desktop.ini") return false
        return imageExts.any { name.endsWith(it) }
    }

    private fun guessMime(name: String): String {
        val low = name.lowercase()
        return when {
            low.endsWith(".png") -> "image/png"
            low.endsWith(".webp") -> "image/webp"
            low.endsWith(".gif") -> "image/gif"
            low.endsWith(".bmp") -> "image/bmp"
            low.endsWith(".avif") -> "image/avif"
            else -> "image/jpeg"
        }
    }

    fun openArchive(rawBytes: ByteArray, fileName: String): JSONObject {
        if (rawBytes.size < 4) {
            return JSONObject().put("ok", false).put("error", "ملف الأرشيف فارغ أو تالف.")
        }

        // Bound active sessions
        if (sessions.size >= 5) {
            val oldest = sessions.entries.minByOrNull { it.value.createdAt }?.key
            if (oldest != null) closeSession(oldest)
        }

        val sessionId = UUID.randomUUID().toString().replace("-", "")
        val ext = File(fileName).extension.ifEmpty { "cbr" }
        val tempFile = File(cacheDir, "shimi_comic_${sessionId}.$ext")
        tempFile.writeBytes(rawBytes)

        var raf: RandomAccessFile? = null
        var archive: IInArchive? = null
        try {
            raf = RandomAccessFile(tempFile, "r")
            archive = SevenZip.openInArchive(null, RandomAccessFileInStream(raf))
            val itemCount = archive.numberOfItems
            val imagePaths = mutableListOf<String>()
            var comicInfoIdx = -1

            for (i in 0 until itemCount) {
                val isFolder = archive.getProperty(i, PropID.IS_FOLDER) as? Boolean ?: false
                if (isFolder) continue
                val path = (archive.getProperty(i, PropID.PATH) as? String) ?: continue
                if (File(path).name.equals("comicinfo.xml", ignoreCase = true)) {
                    comicInfoIdx = i
                } else if (isValidComicImage(path)) {
                    imagePaths.add(path)
                }
            }

            imagePaths.sortWith { a, b -> naturalCompare(a, b) }
            if (imagePaths.isEmpty()) {
                tempFile.delete()
                return JSONObject().put("ok", false).put("error", "لم يتم العثور على صور داخل ملف الكوميكس.")
            }

            val meta = if (comicInfoIdx >= 0) {
                val xmlBytes = extractSingleItem(archive, comicInfoIdx)
                if (xmlBytes != null) parseComicInfoXml(xmlBytes) else JSONObject()
            } else {
                JSONObject()
            }

            sessions[sessionId] = ComicSession(tempFile = tempFile, pages = imagePaths)

            val pagesJson = JSONArray()
            for (p in imagePaths) pagesJson.put(File(p).name)

            return JSONObject()
                .put("ok", true)
                .put("sessionId", sessionId)
                .put("archiveType", ext.lowercase())
                .put("pageCount", imagePaths.size)
                .put("pages", pagesJson)
                .put("meta", meta)
        } catch (e: Exception) {
            tempFile.delete()
            return JSONObject().put("ok", false).put("error", "تعذر فك ضغط ملف CBR: ${e.message}")
        } finally {
            try { archive?.close() } catch (_: Exception) {}
            try { raf?.close() } catch (_: Exception) {}
        }
    }

    fun readPage(sessionId: String, pageIndex: Int): ComicPageResult? {
        val sess = sessions[sessionId] ?: return null
        if (pageIndex < 0 || pageIndex >= sess.pages.size) return null
        val targetPath = sess.pages[pageIndex]

        var raf: RandomAccessFile? = null
        var archive: IInArchive? = null
        try {
            raf = RandomAccessFile(sess.tempFile, "r")
            archive = SevenZip.openInArchive(null, RandomAccessFileInStream(raf))
            for (i in 0 until archive.numberOfItems) {
                val p = archive.getProperty(i, PropID.PATH) as? String ?: continue
                if (p == targetPath) {
                    val bytes = extractSingleItem(archive, i) ?: return null
                    return ComicPageResult(bytes, guessMime(targetPath))
                }
            }
            return null
        } catch (_: Exception) {
            return null
        } finally {
            try { archive?.close() } catch (_: Exception) {}
            try { raf?.close() } catch (_: Exception) {}
        }
    }

    private fun extractSingleItem(archive: IInArchive, index: Int): ByteArray? {
        val out = ByteArrayOutputStream()
        val result = archive.extractSlow(index) { data ->
            out.write(data)
            data.size
        }
        return if (result == ExtractOperationResult.OK) out.toByteArray() else null
    }

    fun closeSession(sessionId: String) {
        val sess = sessions.remove(sessionId) ?: return
        try { sess.tempFile.delete() } catch (_: Exception) {}
    }

    fun closeAll() {
        for (sid in sessions.keys.toList()) closeSession(sid)
    }

    private fun parseComicInfoXml(rawBytes: ByteArray): JSONObject {
        val obj = JSONObject()
        try {
            val doc = DocumentBuilderFactory.newInstance().newDocumentBuilder()
                .parse(ByteArrayInputStream(rawBytes))
            val root = doc.documentElement

            fun getTxt(tag: String): String {
                val nodes = root.childNodes
                for (i in 0 until nodes.length) {
                    val el = nodes.item(i) as? Element ?: continue
                    if (el.tagName.substringAfter(':').equals(tag, ignoreCase = true)) {
                        return el.textContent?.trim() ?: ""
                    }
                }
                return ""
            }

            val title = getTxt("Title")
            val series = getTxt("Series")
            val number = getTxt("Number")
            val volume = getTxt("Volume")
            val writer = getTxt("Writer").ifEmpty { getTxt("Penciller") }.ifEmpty { getTxt("Author") }
            val publisher = getTxt("Publisher")
            val year = getTxt("Year")
            val synopsis = getTxt("Summary")
            val genreRaw = getTxt("Genre")
            val genres = JSONArray()
            if (genreRaw.isNotEmpty()) {
                genreRaw.split(Regex("[,;/]+")).map { it.trim() }.filter { it.isNotEmpty() }.forEach { genres.put(it) }
            }
            val mangaFlag = getTxt("Manga").lowercase()
            val direction = when {
                mangaFlag.contains("righttoleft") || mangaFlag == "yes" -> "rtl"
                mangaFlag == "no" -> "ltr"
                else -> ""
            }

            val displayTitle = when {
                series.isNotEmpty() && title.isEmpty() -> {
                    val suffix = if (number.isNotEmpty()) " #$number" else if (volume.isNotEmpty()) " Vol.$volume" else ""
                    "$series$suffix"
                }
                series.isNotEmpty() && title.isNotEmpty() && !title.contains(series, ignoreCase = true) -> "$series - $title"
                else -> title
            }

            obj.put("title", displayTitle)
                .put("series", series)
                .put("author", writer)
                .put("publisher", publisher)
                .put("year", year)
                .put("synopsis", synopsis)
                .put("genres", genres)
                .put("direction", direction)
        } catch (_: Exception) {
        }
        return obj
    }
}
