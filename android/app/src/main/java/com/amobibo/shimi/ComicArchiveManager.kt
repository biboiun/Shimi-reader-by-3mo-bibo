package com.amobibo.shimi

import net.sf.sevenzipjbinding.ExtractAskMode
import net.sf.sevenzipjbinding.ExtractOperationResult
import net.sf.sevenzipjbinding.IArchiveExtractCallback
import net.sf.sevenzipjbinding.IInArchive
import net.sf.sevenzipjbinding.ISequentialOutStream
import net.sf.sevenzipjbinding.PropID
import net.sf.sevenzipjbinding.SevenZip
import net.sf.sevenzipjbinding.impl.RandomAccessFileInStream
import org.json.JSONArray
import org.json.JSONObject
import org.w3c.dom.Element
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileOutputStream
import java.io.RandomAccessFile
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import javax.xml.parsers.DocumentBuilderFactory

data class ComicPageResult(val bytes: ByteArray, val mime: String)

class ComicArchiveManager(private val cacheDir: File) {

    private data class ComicSession(
        val extractDir: File,
        val pages: List<File>,
        val createdAt: Long = System.currentTimeMillis()
    )

    private val sessions = ConcurrentHashMap<String, ComicSession>()
    private val imageExts = listOf(".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif")
    private val naturalRegex = Regex("(\\d+|\\D+)")

    @Volatile
    private var sevenZipInitialized = false

    @Synchronized
    private fun ensureSevenZipInit() {
        if (sevenZipInitialized) return
        try {
            SevenZip.initSevenZipFromPlatformJAR()
        } catch (_: Throwable) {
            // Some builds auto-initialize via JNI load
        }
        sevenZipInitialized = true
    }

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

    fun openArchiveFile(archiveFile: File, fileName: String): JSONObject {
        if (!archiveFile.exists() || archiveFile.length() < 4) {
            return JSONObject().put("ok", false).put("error", "ملف الأرشيف فارغ أو تالف.")
        }

        ensureSevenZipInit()

        // Keep at most 3 extracted comic sessions on mobile storage
        if (sessions.size >= 3) {
            val oldest = sessions.entries.minByOrNull { it.value.createdAt }?.key
            if (oldest != null) closeSession(oldest)
        }

        val sessionId = UUID.randomUUID().toString().replace("-", "")
        val extractDir = File(cacheDir, "shimi_comic_$sessionId")
        extractDir.mkdirs()

        var raf: RandomAccessFile? = null
        var archive: IInArchive? = null
        try {
            raf = RandomAccessFile(archiveFile, "r")
            archive = SevenZip.openInArchive(null, RandomAccessFileInStream(raf))
            val itemCount = archive.numberOfItems

            data class TargetEntry(val index: Int, val relPath: String, val isComicInfo: Boolean)
            val targets = mutableListOf<TargetEntry>()

            for (i in 0 until itemCount) {
                val isFolder = archive.getProperty(i, PropID.IS_FOLDER) as? Boolean ?: false
                if (isFolder) continue
                val path = (archive.getProperty(i, PropID.PATH) as? String) ?: continue
                if (File(path).name.equals("comicinfo.xml", ignoreCase = true)) {
                    targets.add(TargetEntry(i, path, true))
                } else if (isValidComicImage(path)) {
                    targets.add(TargetEntry(i, path, false))
                }
            }

            if (targets.none { !it.isComicInfo }) {
                extractDir.deleteRecursively()
                return JSONObject().put("ok", false).put("error", "لم يتم العثور على صور داخل ملف الكوميكس.")
            }

            // Single-pass extraction (100x faster than per-page random seeks on solid RAR5 archives)
            val indexToFile = HashMap<Int, File>()
            val imageEntries = mutableListOf<Pair<String, File>>()
            var comicInfoFile: File? = null

            var fileNum = 0
            for (t in targets) {
                if (t.isComicInfo) {
                    val out = File(extractDir, "ComicInfo.xml")
                    indexToFile[t.index] = out
                    comicInfoFile = out
                } else {
                    val ext = File(t.relPath).extension.ifEmpty { "jpg" }
                    val out = File(extractDir, "p_${fileNum++}.$ext")
                    indexToFile[t.index] = out
                    imageEntries.add(t.relPath to out)
                }
            }

            val indices = targets.map { it.index }.toIntArray()
            archive.extract(indices, false, object : IArchiveExtractCallback {
                private var currentStream: FileOutputStream? = null

                override fun getStream(index: Int, extractAskMode: ExtractAskMode): ISequentialOutStream? {
                    if (extractAskMode != ExtractAskMode.EXTRACT) return null
                    val outFile = indexToFile[index] ?: return null
                    currentStream?.close()
                    currentStream = FileOutputStream(outFile)
                    return ISequentialOutStream { data ->
                        currentStream?.write(data)
                        data.size
                    }
                }

                override fun prepareOperation(extractAskMode: ExtractAskMode) {}

                override fun setOperationResult(extractOperationResult: ExtractOperationResult) {
                    try { currentStream?.close() } catch (_: Exception) {}
                    currentStream = null
                }

                override fun setTotal(total: Long) {}
                override fun setCompleted(complete: Long) {}
            })

            val sortedPages = imageEntries
                .filter { it.second.exists() && it.second.length() > 0 }
                .sortedWith { a, b -> naturalCompare(a.first, b.first) }

            if (sortedPages.isEmpty()) {
                extractDir.deleteRecursively()
                return JSONObject().put("ok", false).put("error", "تعذر استخراج صور الكوميكس من الأرشيف.")
            }

            val meta = if (comicInfoFile != null && comicInfoFile.exists()) {
                parseComicInfoXml(comicInfoFile.readBytes())
            } else {
                JSONObject()
            }

            sessions[sessionId] = ComicSession(
                extractDir = extractDir,
                pages = sortedPages.map { it.second }
            )

            val pagesJson = JSONArray()
            for ((rel, _) in sortedPages) pagesJson.put(File(rel).name)

            return JSONObject()
                .put("ok", true)
                .put("sessionId", sessionId)
                .put("archiveType", File(fileName).extension.lowercase().ifEmpty { "cbr" })
                .put("pageCount", sortedPages.size)
                .put("pages", pagesJson)
                .put("meta", meta)
        } catch (e: Throwable) {
            extractDir.deleteRecursively()
            return JSONObject().put("ok", false).put("error", "تعذر فك ضغط ملف CBR: ${e.message}")
        } finally {
            try { archive?.close() } catch (_: Exception) {}
            try { raf?.close() } catch (_: Exception) {}
            try { archiveFile.delete() } catch (_: Exception) {}
        }
    }

    fun readPage(sessionId: String, pageIndex: Int): ComicPageResult? {
        val sess = sessions[sessionId] ?: return null
        if (pageIndex < 0 || pageIndex >= sess.pages.size) return null
        val pageFile = sess.pages[pageIndex]
        if (!pageFile.exists()) return null
        return try {
            ComicPageResult(pageFile.readBytes(), guessMime(pageFile.name))
        } catch (_: Exception) {
            null
        }
    }

    fun closeSession(sessionId: String) {
        val sess = sessions.remove(sessionId) ?: return
        try { sess.extractDir.deleteRecursively() } catch (_: Exception) {}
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
