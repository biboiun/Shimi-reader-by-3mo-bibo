package com.amobibo.shimi

import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.net.URLEncoder
import java.util.concurrent.TimeUnit

object OnlineApiHelper {
    private val client = OkHttpClient.Builder()
        .connectTimeout(8, TimeUnit.SECONDS)
        .readTimeout(10, TimeUnit.SECONDS)
        .build()

    private fun getJson(url: String): JSONObject? {
        val req = Request.Builder().url(url).header("User-Agent", "ShimiReader/0.3.1").build()
        client.newCall(req).execute().use { resp ->
            if (!resp.isSuccessful) return null
            val body = resp.body?.string() ?: return null
            return JSONObject(body)
        }
    }

    private fun postJson(url: String, payload: JSONObject): JSONObject? {
        val req = Request.Builder()
            .url(url)
            .post(payload.toString().toRequestBody("application/json; charset=utf-8".toMediaType()))
            .header("Accept", "application/json")
            .build()
        client.newCall(req).execute().use { resp ->
            if (!resp.isSuccessful) return null
            val body = resp.body?.string() ?: return null
            return JSONObject(body)
        }
    }

    fun translateText(text: String, targetLang: String = "ar"): JSONObject {
        val qEnc = URLEncoder.encode(text, "UTF-8")
        val tlEnc = URLEncoder.encode(targetLang.lowercase(), "UTF-8")

        try {
            val url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=$tlEnc&dt=t&q=$qEnc"
            val req = Request.Builder().url(url).header("User-Agent", "Mozilla/5.0").build()
            client.newCall(req).execute().use { resp ->
                if (resp.isSuccessful) {
                    val arr = JSONArray(resp.body?.string() ?: "[]")
                    val segs = arr.optJSONArray(0)
                    if (segs != null) {
                        val sb = StringBuilder()
                        for (i in 0 until segs.length()) {
                            val seg = segs.optJSONArray(i)
                            val part = seg?.optString(0) ?: ""
                            if (part.isNotEmpty() && part != "null") sb.append(part)
                        }
                        if (sb.isNotEmpty()) {
                            return JSONObject().put("ok", true).put("translated", sb.toString())
                        }
                    }
                }
            }
        } catch (_: Exception) {
        }

        try {
            val mmEnc = URLEncoder.encode(text.take(500), "UTF-8")
            val data = getJson("https://api.mymemory.translated.net/get?q=$mmEnc&langpair=en|$tlEnc")
            val tr = data?.optJSONObject("responseData")?.optString("translatedText") ?: ""
            if (tr.isNotEmpty()) {
                return JSONObject().put("ok", true).put("translated", tr)
            }
        } catch (e: Exception) {
            return JSONObject().put("ok", false).put("error", e.message ?: "Translation failed")
        }

        return JSONObject().put("ok", false).put("error", "تعذرت الترجمة عبر الويب.")
    }

    fun fetchGenres(query: String, bookType: String = "auto"): JSONObject {
        val qEnc = URLEncoder.encode(query, "UTF-8")

        if (bookType == "manga") {
            queryAniList(query, "manga", "[MANGA, ONE_SHOT]")?.let { return it }
            queryJikan(qEnc, "manga", null)?.let { return it }
        }

        if (bookType == "auto" || bookType == "ln") {
            try {
                val jnc = getJson("https://labs.j-novel.club/app/v2/series?format=json&query=$qEnc&limit=3")
                val seriesArr = jnc?.optJSONArray("series")
                if (seriesArr != null) {
                    for (i in 0 until seriesArr.length()) {
                        val s = seriesArr.optJSONObject(i) ?: continue
                        if (s.optString("type") == "NOVEL" && !s.optBoolean("hidden", false)) {
                            val tags = s.optJSONArray("tags") ?: JSONArray()
                            if (tags.length() > 0) {
                                return JSONObject()
                                    .put("ok", true)
                                    .put("source", "J-Novel Club")
                                    .put("kind", "ln")
                                    .put("matchedTitle", s.optString("title", query))
                                    .put("rawGenres", tags)
                                    .put("author", "")
                                    .put("year", s.optString("created").take(4))
                                    .put("publisher", "J-Novel Club")
                                    .put("synopsis", s.optString("description").ifEmpty { s.optString("shortDescription") }.trim())
                            }
                        }
                    }
                }
            } catch (_: Exception) {
            }

            queryAniList(query, "ln", "[NOVEL]")?.let { return it }
            queryJikan(qEnc, "ln", "lightnovel")?.let { return it }
        }

        if (bookType == "auto" || bookType == "book") {
            try {
                val ol = getJson("https://openlibrary.org/search.json?q=$qEnc&fields=title,subject,author_name,first_publish_year,publisher&limit=3")
                val docs = ol?.optJSONArray("docs")
                if (docs != null) {
                    for (i in 0 until docs.length()) {
                        val doc = docs.optJSONObject(i) ?: continue
                        val subs = doc.optJSONArray("subject")
                        if (subs != null && subs.length() > 0) {
                            val limited = JSONArray()
                            for (j in 0 until minOf(10, subs.length())) limited.put(subs.getString(j))
                            val authors = doc.optJSONArray("author_name")
                            val authorStr = if (authors != null && authors.length() > 0) authors.getString(0) else ""
                            val pubs = doc.optJSONArray("publisher")
                            val pubStr = if (pubs != null && pubs.length() > 0) pubs.getString(0) else ""
                            return JSONObject()
                                .put("ok", true)
                                .put("source", "Open Library")
                                .put("kind", "book")
                                .put("matchedTitle", doc.optString("title", query))
                                .put("rawGenres", limited)
                                .put("author", authorStr)
                                .put("year", doc.optString("first_publish_year"))
                                .put("publisher", pubStr)
                                .put("synopsis", "")
                        }
                    }
                }
            } catch (_: Exception) {
            }

            try {
                val gb = getJson("https://www.googleapis.com/books/v1/volumes?q=$qEnc&maxResults=3")
                val items = gb?.optJSONArray("items")
                if (items != null) {
                    for (i in 0 until items.length()) {
                        val info = items.optJSONObject(i)?.optJSONObject("volumeInfo") ?: continue
                        val cats = info.optJSONArray("categories")
                        if (cats != null && cats.length() > 0) {
                            val authors = info.optJSONArray("authors")
                            val authorList = mutableListOf<String>()
                            if (authors != null) for (j in 0 until authors.length()) authorList.add(authors.getString(j))
                            return JSONObject()
                                .put("ok", true)
                                .put("source", "Google Books")
                                .put("kind", "book")
                                .put("matchedTitle", info.optString("title", query))
                                .put("rawGenres", cats)
                                .put("author", authorList.joinToString(", "))
                                .put("year", info.optString("publishedDate").take(4))
                                .put("publisher", info.optString("publisher"))
                                .put("synopsis", info.optString("description").trim())
                        }
                    }
                }
            } catch (_: Exception) {
            }
        }

        return JSONObject().put("ok", false).put("rawGenres", JSONArray()).put("synopsis", "")
    }

    private fun queryAniList(query: String, kind: String, formatFilter: String): JSONObject? {
        return try {
            val gql = JSONObject().put(
                "query",
                """
                query (${'$'}search: String) {
                  Media(search: ${'$'}search, type: MANGA, format_in: $formatFilter) {
                    title { english romaji }
                    genres
                    tags { name rank }
                    startDate { year }
                    staff(perPage: 3) { edges { role node { name { full } } } }
                    description(asHtml: false)
                  }
                }
                """.trimIndent()
            ).put("variables", JSONObject().put("search", query))

            val res = postJson("https://graphql.anilist.co", gql)
            val media = res?.optJSONObject("data")?.optJSONObject("Media") ?: return null
            val rawGenres = JSONArray()
            val gArr = media.optJSONArray("genres")
            if (gArr != null) for (i in 0 until gArr.length()) rawGenres.put(gArr.getString(i))
            val tArr = media.optJSONArray("tags")
            if (tArr != null) {
                for (i in 0 until tArr.length()) {
                    val t = tArr.optJSONObject(i) ?: continue
                    if (t.optInt("rank", 0) >= 60 && t.optString("name").isNotEmpty()) {
                        rawGenres.put(t.getString("name"))
                    }
                }
            }
            if (rawGenres.length() == 0) return null

            val titleObj = media.optJSONObject("title")
            val matched = titleObj?.optString("english")?.ifEmpty { titleObj.optString("romaji") }?.ifEmpty { query } ?: query
            var author = ""
            val edges = media.optJSONObject("staff")?.optJSONArray("edges")
            if (edges != null) {
                for (i in 0 until edges.length()) {
                    val ed = edges.optJSONObject(i) ?: continue
                    val name = ed.optJSONObject("node")?.optJSONObject("name")?.optString("full") ?: ""
                    val role = ed.optString("role").lowercase()
                    if (name.isNotEmpty() && (role.contains("story") || role.contains("author") || author.isEmpty())) {
                        author = name
                        if (role.contains("story")) break
                    }
                }
            }
            val year = media.optJSONObject("startDate")?.optInt("year", 0)?.let { if (it > 0) it.toString() else "" } ?: ""
            JSONObject()
                .put("ok", true)
                .put("source", if (kind == "manga") "AniList (Manga)" else "AniList")
                .put("kind", kind)
                .put("matchedTitle", matched)
                .put("rawGenres", rawGenres)
                .put("author", author)
                .put("year", year)
                .put("publisher", "")
                .put("synopsis", media.optString("description").replace("<br>", "\n").trim())
        } catch (_: Exception) {
            null
        }
    }

    private fun queryJikan(qEnc: String, kind: String, typeParam: String?): JSONObject? {
        return try {
            val typeQuery = if (typeParam != null) "&type=$typeParam" else ""
            val data = getJson("https://api.jikan.moe/v4/manga?q=$qEnc$typeQuery&limit=3")
            val top = data?.optJSONArray("data")?.optJSONObject(0) ?: return null
            val rawGenres = JSONArray()
            for (k in listOf("genres", "themes", "demographics")) {
                val arr = top.optJSONArray(k) ?: continue
                for (i in 0 until arr.length()) {
                    val name = arr.optJSONObject(i)?.optString("name") ?: ""
                    if (name.isNotEmpty()) rawGenres.put(name)
                }
            }
            if (rawGenres.length() == 0) return null
            val authors = mutableListOf<String>()
            val aArr = top.optJSONArray("authors")
            if (aArr != null) for (i in 0 until aArr.length()) aArr.optJSONObject(i)?.optString("name")?.takeIf { it.isNotEmpty() }?.let { authors.add(it) }
            val year = top.optJSONObject("published")?.optString("from")?.take(4) ?: ""
            JSONObject()
                .put("ok", true)
                .put("source", if (kind == "manga") "MyAnimeList (Manga)" else "MyAnimeList")
                .put("kind", kind)
                .put("matchedTitle", top.optString("title", ""))
                .put("rawGenres", rawGenres)
                .put("author", authors.joinToString(", "))
                .put("year", year)
                .put("publisher", "")
                .put("synopsis", top.optString("synopsis").trim())
        } catch (_: Exception) {
            null
        }
    }
}
