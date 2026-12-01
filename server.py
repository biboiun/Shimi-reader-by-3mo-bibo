<<<<<<< HEAD
import atexit
import http.server
import json
import mimetypes
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import uuid
import webbrowser
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

APP_DIR = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))

state = {
    "last_ping": time.time(),
    "has_client": False,
    "bye_at": None,
}
state_lock = threading.Lock()
local_file_tokens = {}
comic_sessions = {}

COMIC_IMAGE_EXTS = (".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif")


def _natural_sort_key(text):
    return [int(tok) if tok.isdigit() else tok.lower() for tok in re.split(r"(\d+)", text)]


def _is_valid_comic_image(rel_path):
    norm = rel_path.replace("\\", "/")
    parts = [p for p in norm.split("/") if p]
    if not parts:
        return False
    for p in parts:
        if p == "__MACOSX" or p.startswith("."):
            return False
    name = parts[-1].lower()
    if name in ("thumbs.db", "desktop.ini"):
        return False
    return name.endswith(COMIC_IMAGE_EXTS)


def _guess_image_mime(filename):
    ext = Path(filename).suffix.lower()
    return {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp",
        ".gif": "image/gif",
        ".bmp": "image/bmp",
        ".avif": "image/avif",
    }.get(ext) or mimetypes.guess_type(filename)[0] or "application/octet-stream"


def _cleanup_comic_session(session_id):
    with state_lock:
        sess = comic_sessions.pop(session_id, None)
    if not sess:
        return
    zf = sess.get("zipfile")
    if zf:
        try:
            zf.close()
        except Exception:
            pass
    temp_dir = sess.get("temp_dir")
    if temp_dir and os.path.isdir(temp_dir):
        shutil.rmtree(temp_dir, ignore_errors=True)


def _cleanup_all_comic_sessions():
    with state_lock:
        ids = list(comic_sessions.keys())
    for sid in ids:
        _cleanup_comic_session(sid)


atexit.register(_cleanup_all_comic_sessions)


def _parse_comicinfo_xml(raw_bytes):
    if not raw_bytes:
        return {}
    try:
        root = ET.fromstring(raw_bytes)
    except Exception:
        return {}

    def get_txt(tag):
        for el in root:
            if el.tag.split("}")[-1].lower() == tag.lower() and el.text:
                return el.text.strip()
        return ""

    title = get_txt("Title")
    series = get_txt("Series")
    number = get_txt("Number")
    volume = get_txt("Volume")
    writer = get_txt("Writer") or get_txt("Penciller") or get_txt("Author")
    publisher = get_txt("Publisher")
    year = get_txt("Year")
    synopsis = get_txt("Summary")
    genre_raw = get_txt("Genre")
    genres = [g.strip() for g in re.split(r"[,;/]+", genre_raw) if g.strip()] if genre_raw else []
    manga_flag = get_txt("Manga").lower()
    direction = ""
    if "righttoleft" in manga_flag or manga_flag == "yes":
        direction = "rtl"
    elif manga_flag == "no":
        direction = "ltr"

    display_title = title
    if series and not title:
        suffix = f" #{number}" if number else (f" Vol.{volume}" if volume else "")
        display_title = f"{series}{suffix}"
    elif series and title and series.lower() not in title.lower():
        display_title = f"{series} - {title}"

    return {
        "title": display_title,
        "series": series,
        "author": writer,
        "publisher": publisher,
        "year": year,
        "synopsis": synopsis,
        "genres": genres,
        "direction": direction,
    }


def open_comic_archive(raw_bytes, filename="comic.cbr"):
    if not raw_bytes or len(raw_bytes) < 4:
        return {"ok": False, "error": "ملف الأرشيف فارغ أو تالف."}

    # Limit concurrent sessions to avoid temp bloat
    with state_lock:
        if len(comic_sessions) >= 6:
            oldest = sorted(comic_sessions.items(), key=lambda kv: kv[1].get("created", 0))
            for old_id, _ in oldest[:-5]:
                threading.Thread(target=_cleanup_comic_session, args=(old_id,), daemon=True).start()

    magic = raw_bytes[:8]
    is_zip = magic.startswith((b"PK\x03\x04", b"PK\x05\x06", b"PK\x07\x08"))
    is_rar = magic.startswith((b"Rar!\x1a\x07\x00", b"Rar!\x1a\x07\x01\x00"))
    is_7z = magic.startswith(b"7z\xbc\xaf\x27\x1c")

    session_id = uuid.uuid4().hex
    temp_dir = tempfile.mkdtemp(prefix="shimi_comic_")

    try:
        # Fast path: ZIP archive (includes CBZ and ZIP-renamed-as-CBR)
        if is_zip:
            archive_path = Path(temp_dir) / "archive.zip"
            archive_path.write_bytes(raw_bytes)
            zf = zipfile.ZipFile(archive_path, "r")
            entries = [
                info.filename
                for info in zf.infolist()
                if not info.is_dir() and _is_valid_comic_image(info.filename)
            ]
            entries.sort(key=_natural_sort_key)
            if not entries:
                zf.close()
                shutil.rmtree(temp_dir, ignore_errors=True)
                return {"ok": False, "error": "لم يتم العثور على صور داخل ملف الكوميكس."}

            comic_meta = {}
            for info in zf.infolist():
                if not info.is_dir() and Path(info.filename).name.lower() == "comicinfo.xml":
                    try:
                        comic_meta = _parse_comicinfo_xml(zf.read(info.filename))
                    except Exception:
                        pass
                    break

            with state_lock:
                comic_sessions[session_id] = {
                    "kind": "zip",
                    "temp_dir": temp_dir,
                    "zipfile": zf,
                    "pages": entries,
                    "created": time.time(),
                }
            return {
                "ok": True,
                "sessionId": session_id,
                "archiveType": "zip",
                "pageCount": len(entries),
                "pages": [Path(e).name for e in entries],
                "meta": comic_meta,
            }

        # RAR / 7z / TAR path using Windows built-in bsdtar (tar.exe) or unrar/7z fallback
        ext = ".rar" if is_rar else (".7z" if is_7z else (Path(filename).suffix.lower() or ".cbr"))
        archive_path = Path(temp_dir) / f"archive{ext}"
        extract_dir = Path(temp_dir) / "extracted"
        extract_dir.mkdir(parents=True, exist_ok=True)
        archive_path.write_bytes(raw_bytes)

        creationflags = 0x08000000 if os.name == "nt" else 0  # CREATE_NO_WINDOW
        extracted_ok = False
        last_err = ""

        # Try tar.exe (Windows 10/11 bsdtar/libarchive supports RAR4, RAR5, 7z, ZIP)
        tar_bin = shutil.which("tar.exe") or shutil.which("tar")
        if tar_bin:
            proc = subprocess.run(
                [tar_bin, "-xf", str(archive_path), "-C", str(extract_dir)],
                capture_output=True,
                text=True,
                creationflags=creationflags,
                timeout=120,
            )
            if proc.returncode == 0:
                extracted_ok = True
            else:
                last_err = (proc.stderr or proc.stdout or "").strip()

        # Fallback: unrar or 7z if installed on system
        if not extracted_ok:
            for tool_name, cmd_fn in [
                ("unrar", lambda b: [b, "x", "-o+", "-idq", str(archive_path), str(extract_dir) + os.sep]),
                ("7z", lambda b: [b, "x", "-y", f"-o{extract_dir}", str(archive_path)]),
            ]:
                tool_bin = shutil.which(tool_name)
                if not tool_bin:
                    continue
                proc = subprocess.run(
                    cmd_fn(tool_bin),
                    capture_output=True,
                    text=True,
                    creationflags=creationflags,
                    timeout=120,
                )
                if proc.returncode == 0:
                    extracted_ok = True
                    break
                last_err = (proc.stderr or proc.stdout or "").strip()

        # Collect extracted images and optional ComicInfo.xml even if tar returned a non-fatal warning
        found_files = []
        comic_meta = {}
        for dirpath, _, filenames in os.walk(extract_dir):
            for fn in filenames:
                full_p = Path(dirpath) / fn
                if fn.lower() == "comicinfo.xml" and not comic_meta:
                    try:
                        comic_meta = _parse_comicinfo_xml(full_p.read_bytes())
                    except Exception:
                        pass
                    continue
                rel = full_p.relative_to(extract_dir).as_posix()
                if _is_valid_comic_image(rel):
                    found_files.append((rel, str(full_p)))

        found_files.sort(key=lambda item: _natural_sort_key(item[0]))

        # Remove raw archive copy to save disk space once extracted
        try:
            archive_path.unlink(missing_ok=True)
        except Exception:
            pass

        if not found_files:
            shutil.rmtree(temp_dir, ignore_errors=True)
            detail = f" ({last_err[:180]})" if last_err else ""
            return {"ok": False, "error": f"تعذر فك ضغط ملف CBR أو لا يحتوي على صور مدعومة.{detail}"}

        with state_lock:
            comic_sessions[session_id] = {
                "kind": "dir",
                "temp_dir": temp_dir,
                "pages": [p for _, p in found_files],
                "names": [Path(rel).name for rel, _ in found_files],
                "created": time.time(),
            }

        return {
            "ok": True,
            "sessionId": session_id,
            "archiveType": "rar" if is_rar else ("7z" if is_7z else "archive"),
            "pageCount": len(found_files),
            "pages": [Path(rel).name for rel, _ in found_files],
            "meta": comic_meta,
        }
    except Exception as exc:
        shutil.rmtree(temp_dir, ignore_errors=True)
        return {"ok": False, "error": f"فشل فتح ملف الكوميكس: {exc}"}


def read_comic_page(session_id, page_index):
    with state_lock:
        sess = comic_sessions.get(session_id)
    if not sess:
        return None, None
    pages = sess.get("pages") or []
    if page_index < 0 or page_index >= len(pages):
        return None, None

    if sess["kind"] == "zip":
        entry = pages[page_index]
        try:
            with state_lock:
                raw = sess["zipfile"].read(entry)
            return raw, _guess_image_mime(entry)
        except Exception:
            return None, None
    else:
        fpath = pages[page_index]
        if not os.path.isfile(fpath):
            return None, None
        with open(fpath, "rb") as f:
            return f.read(), _guess_image_mime(fpath)


def save_file_native(default_name, raw_bytes):
    import tkinter as tk
    from tkinter import filedialog

    ext = Path(default_name).suffix.lower() or ".epub"
    ft_map = {
        ".epub": [("EPUB Book", "*.epub"), ("All Files", "*.*")],
        ".pdf": [("PDF Document", "*.pdf"), ("All Files", "*.*")],
        ".cbz": [("CBZ Comic Archive", "*.cbz"), ("All Files", "*.*")],
        ".jpg": [("JPEG Image", "*.jpg"), ("All Files", "*.*")],
        ".jpeg": [("JPEG Image", "*.jpeg"), ("All Files", "*.*")],
        ".png": [("PNG Image", "*.png"), ("All Files", "*.*")],
        ".webp": [("WebP Image", "*.webp"), ("All Files", "*.*")],
    }
    filetypes = ft_map.get(ext, [("All Files", "*.*")])

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    out_path = filedialog.asksaveasfilename(
        title="حفظ الملف",
        initialfile=default_name,
        defaultextension=ext,
        filetypes=filetypes,
    )
    root.destroy()

    if not out_path:
        return {"ok": False, "cancelled": True}
    with open(out_path, "wb") as f:
        f.write(raw_bytes)
    return {"ok": True, "cancelled": False, "path": out_path}


def _scan_single_folder_files(folder_path, folder_label_override=None):
    root_path = Path(folder_path)
    if not root_path.is_dir():
        return []
    root_name = folder_label_override or root_path.name or str(root_path)
    found = []
    for dirpath, _, filenames in os.walk(root_path):
        rel_dir = Path(dirpath).relative_to(root_path)
        if folder_label_override and str(rel_dir) != ".":
            continue
        folder_label = root_name if str(rel_dir) == "." else f"{root_name} / {rel_dir.as_posix()}"
        dir_str = str(Path(dirpath).resolve())
        for fn in filenames:
            if fn.lower().endswith((".pdf", ".epub", ".cbr", ".cbz")):
                full_p = Path(dirpath) / fn
                try:
                    fsize = full_p.stat().st_size
                except OSError:
                    continue
                tok = uuid.uuid4().hex
                with state_lock:
                    local_file_tokens[tok] = str(full_p)
                found.append({
                    "token": tok,
                    "name": fn,
                    "folder": folder_label,
                    "folderPath": dir_str,
                    "size": fsize,
                })
    return found


def pick_folder_native():
    import tkinter as tk
    from tkinter import filedialog

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    folder = filedialog.askdirectory(title="اختر مجلد السلسلة")
    root.destroy()

    if not folder:
        return {"ok": False, "cancelled": True, "files": []}

    found = _scan_single_folder_files(folder)
    return {"ok": True, "cancelled": False, "rootPath": str(Path(folder).resolve()), "files": found}


def scan_watched_folders(folders_list):
    found = []
    for item in folders_list or []:
        fpath = (item.get("folderPath") or "").strip()
        flabel = (item.get("folderName") or "").strip()
        if not fpath or not os.path.isdir(fpath):
            continue
        found.extend(_scan_single_folder_files(fpath, folder_label_override=flabel or None))
    return {"ok": True, "files": found}


def fetch_json(url, timeout=8, data=None, headers=None):
    hdrs = {"User-Agent": "BookReaderPro/1.0"}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, data=data, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_genres_online(query, book_type="auto"):
    q_enc = urllib.parse.quote(query)

    # 0. Try Manga / Manhwa / Comics via AniList + MyAnimeList + J-Novel Club Manga
    if book_type == "manga":
        try:
            gql = {
                "query": """
                query ($search: String) {
                  Media(search: $search, type: MANGA, format_in: [MANGA, ONE_SHOT]) {
                    title { english romaji }
                    genres
                    tags { name rank }
                    startDate { year }
                    staff(perPage: 3) { edges { role node { name { full } } } }
                    description(asHtml: false)
                  }
                }
                """,
                "variables": {"search": query},
            }
            res = fetch_json(
                "https://graphql.anilist.co",
                data=json.dumps(gql).encode("utf-8"),
                headers={"Content-Type": "application/json", "Accept": "application/json"},
            )
            media = (res.get("data") or {}).get("Media")
            if media:
                raw_genres = list(media.get("genres") or [])
                for t in (media.get("tags") or []):
                    if (t.get("rank") or 0) >= 60 and t.get("name"):
                        raw_genres.append(t["name"])
                title_obj = media.get("title") or {}
                staff_edges = (media.get("staff") or {}).get("edges") or []
                author = ""
                for ed in staff_edges:
                    role = (ed.get("role") or "").lower()
                    name = ((ed.get("node") or {}).get("name") or {}).get("full") or ""
                    if name and ("story" in role or "art" in role or "author" in role or not author):
                        author = name
                        if "story" in role:
                            break
                year = str((media.get("startDate") or {}).get("year") or "")
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "AniList (Manga)",
                        "kind": "manga",
                        "matchedTitle": title_obj.get("english") or title_obj.get("romaji") or query,
                        "rawGenres": raw_genres,
                        "author": author,
                        "year": year,
                        "publisher": "",
                        "synopsis": (media.get("description") or "").replace("<br>", "\n").strip(),
                    }
        except Exception:
            pass

        try:
            url = f"https://api.jikan.moe/v4/manga?q={q_enc}&limit=3"
            items = fetch_json(url).get("data") or []
            if items:
                top = items[0]
                raw_genres = [g["name"] for k in ("genres", "themes", "demographics") for g in (top.get(k) or []) if g.get("name")]
                authors = [a.get("name") for a in (top.get("authors") or []) if a.get("name")]
                pub_from = ((top.get("published") or {}).get("from") or "")[:4]
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "MyAnimeList (Manga)",
                        "kind": "manga",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": ", ".join(authors),
                        "year": pub_from,
                        "publisher": "",
                        "synopsis": (top.get("synopsis") or "").strip(),
                    }
        except Exception:
            pass

        try:
            jnc_url = f"https://labs.j-novel.club/app/v2/series?format=json&query={q_enc}&limit=3"
            jnc_data = fetch_json(jnc_url, timeout=8)
            mangas = [s for s in (jnc_data.get("series") or []) if s.get("type") == "MANGA" and not s.get("hidden")]
            if mangas:
                top = mangas[0]
                raw_genres = list(top.get("tags") or [])
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "J-Novel Club (Manga)",
                        "kind": "manga",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": "",
                        "year": (top.get("created") or "")[:4],
                        "publisher": "J-Novel Club",
                        "synopsis": (top.get("description") or top.get("shortDescription") or "").strip(),
                    }
        except Exception:
            pass

    # 1. Try Light Novel via J-Novel Club v2 API + AniList + MyAnimeList
    if book_type in ("auto", "ln"):
        try:
            jnc_url = f"https://labs.j-novel.club/app/v2/series?format=json&query={q_enc}&limit=3"
            jnc_data = fetch_json(jnc_url, timeout=8)
            novels = [s for s in (jnc_data.get("series") or []) if s.get("type") == "NOVEL" and not s.get("hidden")]
            if novels:
                top = novels[0]
                raw_genres = list(top.get("tags") or [])
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "J-Novel Club",
                        "kind": "ln",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": "",
                        "year": (top.get("created") or "")[:4],
                        "publisher": "J-Novel Club",
                        "synopsis": (top.get("description") or top.get("shortDescription") or "").strip(),
                    }
        except Exception:
            pass

        try:
            gql = {
                "query": """
                query ($search: String) {
                  Media(search: $search, type: MANGA, format: NOVEL) {
                    title { english romaji }
                    genres
                    tags { name rank }
                    startDate { year }
                    staff(perPage: 3) { edges { role node { name { full } } } }
                    description(asHtml: false)
                  }
                }
                """,
                "variables": {"search": query},
            }
            res = fetch_json(
                "https://graphql.anilist.co",
                data=json.dumps(gql).encode("utf-8"),
                headers={"Content-Type": "application/json", "Accept": "application/json"},
            )
            media = (res.get("data") or {}).get("Media")
            if media:
                raw_genres = list(media.get("genres") or [])
                for t in (media.get("tags") or []):
                    if (t.get("rank") or 0) >= 60 and t.get("name"):
                        raw_genres.append(t["name"])
                title_obj = media.get("title") or {}
                staff_edges = (media.get("staff") or {}).get("edges") or []
                author = ""
                for ed in staff_edges:
                    role = (ed.get("role") or "").lower()
                    name = ((ed.get("node") or {}).get("name") or {}).get("full") or ""
                    if name and ("story" in role or "author" in role or not author):
                        author = name
                        if "story" in role:
                            break
                year = str((media.get("startDate") or {}).get("year") or "")
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "AniList",
                        "kind": "ln",
                        "matchedTitle": title_obj.get("english") or title_obj.get("romaji") or query,
                        "rawGenres": raw_genres,
                        "author": author,
                        "year": year,
                        "publisher": "",
                        "synopsis": (media.get("description") or "").replace("<br>", "\n").strip(),
                    }
        except Exception:
            pass

        # Fallback LN: Jikan (MyAnimeList)
        try:
            url = f"https://api.jikan.moe/v4/manga?q={q_enc}&type=lightnovel&limit=3"
            items = fetch_json(url).get("data") or []
            if items:
                top = items[0]
                raw_genres = [g["name"] for k in ("genres", "themes", "demographics") for g in (top.get(k) or []) if g.get("name")]
                authors = [a.get("name") for a in (top.get("authors") or []) if a.get("name")]
                pub_from = ((top.get("published") or {}).get("from") or "")[:4]
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "MyAnimeList",
                        "kind": "ln",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": ", ".join(authors),
                        "year": pub_from,
                        "publisher": "",
                        "synopsis": (top.get("synopsis") or "").strip(),
                    }
        except Exception:
            pass

    # 2. Try Regular Book via Open Library
    if book_type in ("auto", "book"):
        try:
            url = f"https://openlibrary.org/search.json?q={q_enc}&fields=title,subject,author_name,first_publish_year,publisher&limit=3"
            data = fetch_json(url)
            for doc in data.get("docs") or []:
                subjects = (doc.get("subject") or [])[:10]
                if subjects:
                    return {
                        "ok": True,
                        "source": "Open Library",
                        "kind": "book",
                        "matchedTitle": doc.get("title") or query,
                        "rawGenres": subjects,
                        "author": ", ".join((doc.get("author_name") or [])[:2]),
                        "year": str(doc.get("first_publish_year") or ""),
                        "publisher": ((doc.get("publisher") or [])[:1] or [""])[0],
                        "synopsis": "",
                    }
        except Exception:
            pass

        # Fallback Book: Google Books
        try:
            url = f"https://www.googleapis.com/books/v1/volumes?q={q_enc}&maxResults=3"
            data = fetch_json(url)
            for item in data.get("items") or []:
                info = item.get("volumeInfo") or {}
                cats = info.get("categories") or []
                if cats:
                    return {
                        "ok": True,
                        "source": "Google Books",
                        "kind": "book",
                        "matchedTitle": info.get("title") or query,
                        "rawGenres": cats,
                        "author": ", ".join(info.get("authors") or []),
                        "year": (info.get("publishedDate") or "")[:4],
                        "publisher": info.get("publisher") or "",
                        "synopsis": (info.get("description") or "").strip(),
                    }
        except Exception:
            pass

    return {"ok": False, "rawGenres": [], "synopsis": ""}


def translate_web(text, target_lang="ar"):
    tl = target_lang.lower()
    # 1. Keyless Google Translate web endpoint
    try:
        api_url = (
            "https://translate.googleapis.com/translate_a/single"
            f"?client=gtx&sl=auto&tl={urllib.parse.quote(tl)}&dt=t&q={urllib.parse.quote(text)}"
        )
        req = urllib.request.Request(api_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            translated = "".join(seg[0] for seg in (data[0] or []) if seg and seg[0])
            if translated:
                return {"ok": True, "translated": translated}
    except Exception:
        pass

    # 2. Fallback: MyMemory keyless web API
    try:
        mm_url = f"https://api.mymemory.translated.net/get?q={urllib.parse.quote(text[:500])}&langpair=en|{urllib.parse.quote(tl)}"
        data = fetch_json(mm_url, timeout=8)
        translated = (data.get("responseData") or {}).get("translatedText") or ""
        if translated:
            return {"ok": True, "translated": translated}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}

    return {"ok": False, "error": "تعذرت الترجمة عبر الويب."}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIR), **kwargs)

    def end_headers(self):
        parsed_path = urllib.parse.urlparse(self.path).path.lower()
        if parsed_path.endswith((".html", ".js", ".mjs", ".css")) or parsed_path in ("", "/"):
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".svg": "image/svg+xml",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".ico": "image/x-icon",
        ".json": "application/json; charset=utf-8",
        ".woff2": "font/woff2",
    }

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        with state_lock:
            state["last_ping"] = time.time()
            state["has_client"] = True
            state["bye_at"] = None

        if parsed.path == "/api/ping":
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(b"ok")
            return

        if parsed.path == "/api/translate":
            qs = urllib.parse.parse_qs(parsed.query)
            text = (qs.get("q") or [""])[0].strip()[:4000]
            tl = (qs.get("tl") or ["ar"])[0]
            result = translate_web(text, tl) if text else {"ok": False, "translated": ""}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/api/local_file":
            qs = urllib.parse.parse_qs(parsed.query)
            tok = (qs.get("token") or [""])[0]
            with state_lock:
                fpath = local_file_tokens.pop(tok, None)
            if not fpath or not os.path.isfile(fpath):
                self.send_response(404)
                self.end_headers()
                return
            with open(fpath, "rb") as f:
                raw = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)
            return

        if parsed.path == "/api/comic/page":
            qs = urllib.parse.parse_qs(parsed.query)
            sid = (qs.get("session") or [""])[0]
            try:
                idx = int((qs.get("index") or ["-1"])[0])
            except ValueError:
                idx = -1
            raw, mime = read_comic_page(sid, idx)
            if raw is None:
                self.send_response(404)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "private, max-age=3600")
            self.end_headers()
            self.wfile.write(raw)
            return

        if parsed.path == "/api/fetch_genres":
            qs = urllib.parse.parse_qs(parsed.query)
            q = (qs.get("q") or [""])[0].strip()[:200]
            btype = (qs.get("type") or ["auto"])[0]
            result = fetch_genres_online(q, btype) if q else {"ok": False, "rawGenres": []}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return

        super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path == "/api/bye":
            with state_lock:
                state["bye_at"] = time.time()
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/comic/open":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            fname = Path((qs.get("name") or ["comic.cbr"])[0]).name
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(length)
            result = open_comic_archive(raw, fname)
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200 if result.get("ok") else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/comic/close":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            sid = (qs.get("session") or [""])[0]
            if sid:
                _cleanup_comic_session(sid)
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/save_file":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            fname = Path((qs.get("name") or ["converted.epub"])[0]).name
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(length)
            result = save_file_native(fname, raw)
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/open_url":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 4096))
            try:
                url = (json.loads(raw.decode("utf-8")).get("url") or "").strip()
            except Exception:
                url = ""
            if url.startswith(("https://", "http://")):
                webbrowser.open(url)
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/pick_folder":
            result = pick_folder_native()
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/scan_folders":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 65536))
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            result = scan_watched_folders(body.get("folders") or [])
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/translate":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 32768))
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            text = (body.get("q") or "").strip()[:4000]
            tl = body.get("tl") or "ar"
            result = translate_web(text, tl) if text else {"ok": False, "translated": ""}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        self.send_response(404)
        self.end_headers()

    def log_message(self, format, *args):
        if args and len(args) >= 2 and str(args[1]).startswith(("4", "5")):
            super().log_message(format, *args)


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def watchdog_loop(httpd, idle_timeout=180.0, startup_grace=60.0):
    start_time = time.time()
    while True:
        time.sleep(1.5)
        now = time.time()
        with state_lock:
            has_client = state["has_client"]
            last_ping = state["last_ping"]
            bye_at = state["bye_at"]

        # If client explicitly sent /api/bye and no new ping arrived within 3.5s (not a page refresh)
        if bye_at is not None and (now - bye_at) > 3.5 and last_ping <= bye_at:
            print("Browser closed. Shutting down Book Reader server...")
            httpd.shutdown()
            return

        # If client connected before and stopped pinging for > idle_timeout
        if has_client and (now - last_ping) > idle_timeout:
            print("No active reader tab. Shutting down Book Reader server...")
            httpd.shutdown()
            return

        # If nobody ever opened the page within startup_grace
        if not has_client and (now - start_time) > startup_grace:
            print("Startup timeout reached with no open tab. Shutting down...")
            httpd.shutdown()
            return


def main():
    no_browser = "--no-browser" in sys.argv
    no_watchdog = "--no-watchdog" in sys.argv
    preferred_port = 8765
    for arg in sys.argv[1:]:
        if arg.isdigit():
            preferred_port = int(arg)

    try:
        httpd = ReusableTCPServer(("127.0.0.1", preferred_port), QuietHandler)
    except OSError:
        httpd = ReusableTCPServer(("127.0.0.1", 0), QuietHandler)

    port = httpd.server_address[1]
    url = f"http://127.0.0.1:{port}/index.html"
    print(f"Book Reader running at {url}")
    print("Server will automatically close when you close the reader tab.")

    if not no_watchdog:
        t = threading.Thread(target=watchdog_loop, args=(httpd,), daemon=True)
        t.start()

    if not no_browser:
        webbrowser.open(url)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Book Reader...")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
=======
import atexit
import http.server
import json
import mimetypes
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import uuid
import webbrowser
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

APP_DIR = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))

state = {
    "last_ping": time.time(),
    "has_client": False,
    "bye_at": None,
}
state_lock = threading.Lock()
local_file_tokens = {}
comic_sessions = {}

COMIC_IMAGE_EXTS = (".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif")


def _natural_sort_key(text):
    return [int(tok) if tok.isdigit() else tok.lower() for tok in re.split(r"(\d+)", text)]


def _is_valid_comic_image(rel_path):
    norm = rel_path.replace("\\", "/")
    parts = [p for p in norm.split("/") if p]
    if not parts:
        return False
    for p in parts:
        if p == "__MACOSX" or p.startswith("."):
            return False
    name = parts[-1].lower()
    if name in ("thumbs.db", "desktop.ini"):
        return False
    return name.endswith(COMIC_IMAGE_EXTS)


def _guess_image_mime(filename):
    ext = Path(filename).suffix.lower()
    return {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp",
        ".gif": "image/gif",
        ".bmp": "image/bmp",
        ".avif": "image/avif",
    }.get(ext) or mimetypes.guess_type(filename)[0] or "application/octet-stream"


def _cleanup_comic_session(session_id):
    with state_lock:
        sess = comic_sessions.pop(session_id, None)
    if not sess:
        return
    zf = sess.get("zipfile")
    if zf:
        try:
            zf.close()
        except Exception:
            pass
    temp_dir = sess.get("temp_dir")
    if temp_dir and os.path.isdir(temp_dir):
        shutil.rmtree(temp_dir, ignore_errors=True)


def _cleanup_all_comic_sessions():
    with state_lock:
        ids = list(comic_sessions.keys())
    for sid in ids:
        _cleanup_comic_session(sid)


atexit.register(_cleanup_all_comic_sessions)


def _parse_comicinfo_xml(raw_bytes):
    if not raw_bytes:
        return {}
    try:
        root = ET.fromstring(raw_bytes)
    except Exception:
        return {}

    def get_txt(tag):
        for el in root:
            if el.tag.split("}")[-1].lower() == tag.lower() and el.text:
                return el.text.strip()
        return ""

    title = get_txt("Title")
    series = get_txt("Series")
    number = get_txt("Number")
    volume = get_txt("Volume")
    writer = get_txt("Writer") or get_txt("Penciller") or get_txt("Author")
    publisher = get_txt("Publisher")
    year = get_txt("Year")
    synopsis = get_txt("Summary")
    genre_raw = get_txt("Genre")
    genres = [g.strip() for g in re.split(r"[,;/]+", genre_raw) if g.strip()] if genre_raw else []
    manga_flag = get_txt("Manga").lower()
    direction = ""
    if "righttoleft" in manga_flag or manga_flag == "yes":
        direction = "rtl"
    elif manga_flag == "no":
        direction = "ltr"

    display_title = title
    if series and not title:
        suffix = f" #{number}" if number else (f" Vol.{volume}" if volume else "")
        display_title = f"{series}{suffix}"
    elif series and title and series.lower() not in title.lower():
        display_title = f"{series} - {title}"

    return {
        "title": display_title,
        "series": series,
        "author": writer,
        "publisher": publisher,
        "year": year,
        "synopsis": synopsis,
        "genres": genres,
        "direction": direction,
    }


def open_comic_archive(raw_bytes, filename="comic.cbr"):
    if not raw_bytes or len(raw_bytes) < 4:
        return {"ok": False, "error": "ملف الأرشيف فارغ أو تالف."}

    # Limit concurrent sessions to avoid temp bloat
    with state_lock:
        if len(comic_sessions) >= 6:
            oldest = sorted(comic_sessions.items(), key=lambda kv: kv[1].get("created", 0))
            for old_id, _ in oldest[:-5]:
                threading.Thread(target=_cleanup_comic_session, args=(old_id,), daemon=True).start()

    magic = raw_bytes[:8]
    is_zip = magic.startswith((b"PK\x03\x04", b"PK\x05\x06", b"PK\x07\x08"))
    is_rar = magic.startswith((b"Rar!\x1a\x07\x00", b"Rar!\x1a\x07\x01\x00"))
    is_7z = magic.startswith(b"7z\xbc\xaf\x27\x1c")

    session_id = uuid.uuid4().hex
    temp_dir = tempfile.mkdtemp(prefix="shimi_comic_")

    try:
        # Fast path: ZIP archive (includes CBZ and ZIP-renamed-as-CBR)
        if is_zip:
            archive_path = Path(temp_dir) / "archive.zip"
            archive_path.write_bytes(raw_bytes)
            zf = zipfile.ZipFile(archive_path, "r")
            entries = [
                info.filename
                for info in zf.infolist()
                if not info.is_dir() and _is_valid_comic_image(info.filename)
            ]
            entries.sort(key=_natural_sort_key)
            if not entries:
                zf.close()
                shutil.rmtree(temp_dir, ignore_errors=True)
                return {"ok": False, "error": "لم يتم العثور على صور داخل ملف الكوميكس."}

            comic_meta = {}
            for info in zf.infolist():
                if not info.is_dir() and Path(info.filename).name.lower() == "comicinfo.xml":
                    try:
                        comic_meta = _parse_comicinfo_xml(zf.read(info.filename))
                    except Exception:
                        pass
                    break

            with state_lock:
                comic_sessions[session_id] = {
                    "kind": "zip",
                    "temp_dir": temp_dir,
                    "zipfile": zf,
                    "pages": entries,
                    "created": time.time(),
                }
            return {
                "ok": True,
                "sessionId": session_id,
                "archiveType": "zip",
                "pageCount": len(entries),
                "pages": [Path(e).name for e in entries],
                "meta": comic_meta,
            }

        # RAR / 7z / TAR path using Windows built-in bsdtar (tar.exe) or unrar/7z fallback
        ext = ".rar" if is_rar else (".7z" if is_7z else (Path(filename).suffix.lower() or ".cbr"))
        archive_path = Path(temp_dir) / f"archive{ext}"
        extract_dir = Path(temp_dir) / "extracted"
        extract_dir.mkdir(parents=True, exist_ok=True)
        archive_path.write_bytes(raw_bytes)

        creationflags = 0x08000000 if os.name == "nt" else 0  # CREATE_NO_WINDOW
        extracted_ok = False
        last_err = ""

        # Try tar.exe (Windows 10/11 bsdtar/libarchive supports RAR4, RAR5, 7z, ZIP)
        tar_bin = shutil.which("tar.exe") or shutil.which("tar")
        if tar_bin:
            proc = subprocess.run(
                [tar_bin, "-xf", str(archive_path), "-C", str(extract_dir)],
                capture_output=True,
                text=True,
                creationflags=creationflags,
                timeout=120,
            )
            if proc.returncode == 0:
                extracted_ok = True
            else:
                last_err = (proc.stderr or proc.stdout or "").strip()

        # Fallback: unrar or 7z if installed on system
        if not extracted_ok:
            for tool_name, cmd_fn in [
                ("unrar", lambda b: [b, "x", "-o+", "-idq", str(archive_path), str(extract_dir) + os.sep]),
                ("7z", lambda b: [b, "x", "-y", f"-o{extract_dir}", str(archive_path)]),
            ]:
                tool_bin = shutil.which(tool_name)
                if not tool_bin:
                    continue
                proc = subprocess.run(
                    cmd_fn(tool_bin),
                    capture_output=True,
                    text=True,
                    creationflags=creationflags,
                    timeout=120,
                )
                if proc.returncode == 0:
                    extracted_ok = True
                    break
                last_err = (proc.stderr or proc.stdout or "").strip()

        # Collect extracted images and optional ComicInfo.xml even if tar returned a non-fatal warning
        found_files = []
        comic_meta = {}
        for dirpath, _, filenames in os.walk(extract_dir):
            for fn in filenames:
                full_p = Path(dirpath) / fn
                if fn.lower() == "comicinfo.xml" and not comic_meta:
                    try:
                        comic_meta = _parse_comicinfo_xml(full_p.read_bytes())
                    except Exception:
                        pass
                    continue
                rel = full_p.relative_to(extract_dir).as_posix()
                if _is_valid_comic_image(rel):
                    found_files.append((rel, str(full_p)))

        found_files.sort(key=lambda item: _natural_sort_key(item[0]))

        # Remove raw archive copy to save disk space once extracted
        try:
            archive_path.unlink(missing_ok=True)
        except Exception:
            pass

        if not found_files:
            shutil.rmtree(temp_dir, ignore_errors=True)
            detail = f" ({last_err[:180]})" if last_err else ""
            return {"ok": False, "error": f"تعذر فك ضغط ملف CBR أو لا يحتوي على صور مدعومة.{detail}"}

        with state_lock:
            comic_sessions[session_id] = {
                "kind": "dir",
                "temp_dir": temp_dir,
                "pages": [p for _, p in found_files],
                "names": [Path(rel).name for rel, _ in found_files],
                "created": time.time(),
            }

        return {
            "ok": True,
            "sessionId": session_id,
            "archiveType": "rar" if is_rar else ("7z" if is_7z else "archive"),
            "pageCount": len(found_files),
            "pages": [Path(rel).name for rel, _ in found_files],
            "meta": comic_meta,
        }
    except Exception as exc:
        shutil.rmtree(temp_dir, ignore_errors=True)
        return {"ok": False, "error": f"فشل فتح ملف الكوميكس: {exc}"}


def read_comic_page(session_id, page_index):
    with state_lock:
        sess = comic_sessions.get(session_id)
    if not sess:
        return None, None
    pages = sess.get("pages") or []
    if page_index < 0 or page_index >= len(pages):
        return None, None

    if sess["kind"] == "zip":
        entry = pages[page_index]
        try:
            with state_lock:
                raw = sess["zipfile"].read(entry)
            return raw, _guess_image_mime(entry)
        except Exception:
            return None, None
    else:
        fpath = pages[page_index]
        if not os.path.isfile(fpath):
            return None, None
        with open(fpath, "rb") as f:
            return f.read(), _guess_image_mime(fpath)


def save_file_native(default_name, raw_bytes):
    import tkinter as tk
    from tkinter import filedialog

    ext = Path(default_name).suffix.lower() or ".epub"
    ft_map = {
        ".epub": [("EPUB Book", "*.epub"), ("All Files", "*.*")],
        ".pdf": [("PDF Document", "*.pdf"), ("All Files", "*.*")],
        ".cbz": [("CBZ Comic Archive", "*.cbz"), ("All Files", "*.*")],
        ".jpg": [("JPEG Image", "*.jpg"), ("All Files", "*.*")],
        ".jpeg": [("JPEG Image", "*.jpeg"), ("All Files", "*.*")],
        ".png": [("PNG Image", "*.png"), ("All Files", "*.*")],
        ".webp": [("WebP Image", "*.webp"), ("All Files", "*.*")],
    }
    filetypes = ft_map.get(ext, [("All Files", "*.*")])

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    out_path = filedialog.asksaveasfilename(
        title="حفظ الملف",
        initialfile=default_name,
        defaultextension=ext,
        filetypes=filetypes,
    )
    root.destroy()

    if not out_path:
        return {"ok": False, "cancelled": True}
    with open(out_path, "wb") as f:
        f.write(raw_bytes)
    return {"ok": True, "cancelled": False, "path": out_path}


def _scan_single_folder_files(folder_path, folder_label_override=None):
    root_path = Path(folder_path)
    if not root_path.is_dir():
        return []
    root_name = folder_label_override or root_path.name or str(root_path)
    found = []
    for dirpath, _, filenames in os.walk(root_path):
        rel_dir = Path(dirpath).relative_to(root_path)
        if folder_label_override and str(rel_dir) != ".":
            continue
        folder_label = root_name if str(rel_dir) == "." else f"{root_name} / {rel_dir.as_posix()}"
        dir_str = str(Path(dirpath).resolve())
        for fn in filenames:
            if fn.lower().endswith((".pdf", ".epub", ".cbr", ".cbz")):
                full_p = Path(dirpath) / fn
                try:
                    fsize = full_p.stat().st_size
                except OSError:
                    continue
                tok = uuid.uuid4().hex
                with state_lock:
                    local_file_tokens[tok] = str(full_p)
                found.append({
                    "token": tok,
                    "name": fn,
                    "folder": folder_label,
                    "folderPath": dir_str,
                    "size": fsize,
                })
    return found


def pick_folder_native():
    import tkinter as tk
    from tkinter import filedialog

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
    except Exception:
        pass
    folder = filedialog.askdirectory(title="اختر مجلد السلسلة")
    root.destroy()

    if not folder:
        return {"ok": False, "cancelled": True, "files": []}

    found = _scan_single_folder_files(folder)
    return {"ok": True, "cancelled": False, "rootPath": str(Path(folder).resolve()), "files": found}


def scan_watched_folders(folders_list):
    found = []
    for item in folders_list or []:
        fpath = (item.get("folderPath") or "").strip()
        flabel = (item.get("folderName") or "").strip()
        if not fpath or not os.path.isdir(fpath):
            continue
        found.extend(_scan_single_folder_files(fpath, folder_label_override=flabel or None))
    return {"ok": True, "files": found}


def fetch_json(url, timeout=8, data=None, headers=None):
    hdrs = {"User-Agent": "BookReaderPro/1.0"}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, data=data, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_genres_online(query, book_type="auto"):
    q_enc = urllib.parse.quote(query)

    # 0. Try Manga / Manhwa / Comics via AniList + MyAnimeList + J-Novel Club Manga
    if book_type == "manga":
        try:
            gql = {
                "query": """
                query ($search: String) {
                  Media(search: $search, type: MANGA, format_in: [MANGA, ONE_SHOT]) {
                    title { english romaji }
                    genres
                    tags { name rank }
                    startDate { year }
                    staff(perPage: 3) { edges { role node { name { full } } } }
                    description(asHtml: false)
                  }
                }
                """,
                "variables": {"search": query},
            }
            res = fetch_json(
                "https://graphql.anilist.co",
                data=json.dumps(gql).encode("utf-8"),
                headers={"Content-Type": "application/json", "Accept": "application/json"},
            )
            media = (res.get("data") or {}).get("Media")
            if media:
                raw_genres = list(media.get("genres") or [])
                for t in (media.get("tags") or []):
                    if (t.get("rank") or 0) >= 60 and t.get("name"):
                        raw_genres.append(t["name"])
                title_obj = media.get("title") or {}
                staff_edges = (media.get("staff") or {}).get("edges") or []
                author = ""
                for ed in staff_edges:
                    role = (ed.get("role") or "").lower()
                    name = ((ed.get("node") or {}).get("name") or {}).get("full") or ""
                    if name and ("story" in role or "art" in role or "author" in role or not author):
                        author = name
                        if "story" in role:
                            break
                year = str((media.get("startDate") or {}).get("year") or "")
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "AniList (Manga)",
                        "kind": "manga",
                        "matchedTitle": title_obj.get("english") or title_obj.get("romaji") or query,
                        "rawGenres": raw_genres,
                        "author": author,
                        "year": year,
                        "publisher": "",
                        "synopsis": (media.get("description") or "").replace("<br>", "\n").strip(),
                    }
        except Exception:
            pass

        try:
            url = f"https://api.jikan.moe/v4/manga?q={q_enc}&limit=3"
            items = fetch_json(url).get("data") or []
            if items:
                top = items[0]
                raw_genres = [g["name"] for k in ("genres", "themes", "demographics") for g in (top.get(k) or []) if g.get("name")]
                authors = [a.get("name") for a in (top.get("authors") or []) if a.get("name")]
                pub_from = ((top.get("published") or {}).get("from") or "")[:4]
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "MyAnimeList (Manga)",
                        "kind": "manga",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": ", ".join(authors),
                        "year": pub_from,
                        "publisher": "",
                        "synopsis": (top.get("synopsis") or "").strip(),
                    }
        except Exception:
            pass

        try:
            jnc_url = f"https://labs.j-novel.club/app/v2/series?format=json&query={q_enc}&limit=3"
            jnc_data = fetch_json(jnc_url, timeout=8)
            mangas = [s for s in (jnc_data.get("series") or []) if s.get("type") == "MANGA" and not s.get("hidden")]
            if mangas:
                top = mangas[0]
                raw_genres = list(top.get("tags") or [])
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "J-Novel Club (Manga)",
                        "kind": "manga",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": "",
                        "year": (top.get("created") or "")[:4],
                        "publisher": "J-Novel Club",
                        "synopsis": (top.get("description") or top.get("shortDescription") or "").strip(),
                    }
        except Exception:
            pass

    # 1. Try Light Novel via J-Novel Club v2 API + AniList + MyAnimeList
    if book_type in ("auto", "ln"):
        try:
            jnc_url = f"https://labs.j-novel.club/app/v2/series?format=json&query={q_enc}&limit=3"
            jnc_data = fetch_json(jnc_url, timeout=8)
            novels = [s for s in (jnc_data.get("series") or []) if s.get("type") == "NOVEL" and not s.get("hidden")]
            if novels:
                top = novels[0]
                raw_genres = list(top.get("tags") or [])
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "J-Novel Club",
                        "kind": "ln",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": "",
                        "year": (top.get("created") or "")[:4],
                        "publisher": "J-Novel Club",
                        "synopsis": (top.get("description") or top.get("shortDescription") or "").strip(),
                    }
        except Exception:
            pass

        try:
            gql = {
                "query": """
                query ($search: String) {
                  Media(search: $search, type: MANGA, format: NOVEL) {
                    title { english romaji }
                    genres
                    tags { name rank }
                    startDate { year }
                    staff(perPage: 3) { edges { role node { name { full } } } }
                    description(asHtml: false)
                  }
                }
                """,
                "variables": {"search": query},
            }
            res = fetch_json(
                "https://graphql.anilist.co",
                data=json.dumps(gql).encode("utf-8"),
                headers={"Content-Type": "application/json", "Accept": "application/json"},
            )
            media = (res.get("data") or {}).get("Media")
            if media:
                raw_genres = list(media.get("genres") or [])
                for t in (media.get("tags") or []):
                    if (t.get("rank") or 0) >= 60 and t.get("name"):
                        raw_genres.append(t["name"])
                title_obj = media.get("title") or {}
                staff_edges = (media.get("staff") or {}).get("edges") or []
                author = ""
                for ed in staff_edges:
                    role = (ed.get("role") or "").lower()
                    name = ((ed.get("node") or {}).get("name") or {}).get("full") or ""
                    if name and ("story" in role or "author" in role or not author):
                        author = name
                        if "story" in role:
                            break
                year = str((media.get("startDate") or {}).get("year") or "")
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "AniList",
                        "kind": "ln",
                        "matchedTitle": title_obj.get("english") or title_obj.get("romaji") or query,
                        "rawGenres": raw_genres,
                        "author": author,
                        "year": year,
                        "publisher": "",
                        "synopsis": (media.get("description") or "").replace("<br>", "\n").strip(),
                    }
        except Exception:
            pass

        # Fallback LN: Jikan (MyAnimeList)
        try:
            url = f"https://api.jikan.moe/v4/manga?q={q_enc}&type=lightnovel&limit=3"
            items = fetch_json(url).get("data") or []
            if items:
                top = items[0]
                raw_genres = [g["name"] for k in ("genres", "themes", "demographics") for g in (top.get(k) or []) if g.get("name")]
                authors = [a.get("name") for a in (top.get("authors") or []) if a.get("name")]
                pub_from = ((top.get("published") or {}).get("from") or "")[:4]
                if raw_genres:
                    return {
                        "ok": True,
                        "source": "MyAnimeList",
                        "kind": "ln",
                        "matchedTitle": top.get("title") or query,
                        "rawGenres": raw_genres,
                        "author": ", ".join(authors),
                        "year": pub_from,
                        "publisher": "",
                        "synopsis": (top.get("synopsis") or "").strip(),
                    }
        except Exception:
            pass

    # 2. Try Regular Book via Open Library
    if book_type in ("auto", "book"):
        try:
            url = f"https://openlibrary.org/search.json?q={q_enc}&fields=title,subject,author_name,first_publish_year,publisher&limit=3"
            data = fetch_json(url)
            for doc in data.get("docs") or []:
                subjects = (doc.get("subject") or [])[:10]
                if subjects:
                    return {
                        "ok": True,
                        "source": "Open Library",
                        "kind": "book",
                        "matchedTitle": doc.get("title") or query,
                        "rawGenres": subjects,
                        "author": ", ".join((doc.get("author_name") or [])[:2]),
                        "year": str(doc.get("first_publish_year") or ""),
                        "publisher": ((doc.get("publisher") or [])[:1] or [""])[0],
                        "synopsis": "",
                    }
        except Exception:
            pass

        # Fallback Book: Google Books
        try:
            url = f"https://www.googleapis.com/books/v1/volumes?q={q_enc}&maxResults=3"
            data = fetch_json(url)
            for item in data.get("items") or []:
                info = item.get("volumeInfo") or {}
                cats = info.get("categories") or []
                if cats:
                    return {
                        "ok": True,
                        "source": "Google Books",
                        "kind": "book",
                        "matchedTitle": info.get("title") or query,
                        "rawGenres": cats,
                        "author": ", ".join(info.get("authors") or []),
                        "year": (info.get("publishedDate") or "")[:4],
                        "publisher": info.get("publisher") or "",
                        "synopsis": (info.get("description") or "").strip(),
                    }
        except Exception:
            pass

    return {"ok": False, "rawGenres": [], "synopsis": ""}


def translate_web(text, target_lang="ar"):
    tl = target_lang.lower()
    # 1. Keyless Google Translate web endpoint
    try:
        api_url = (
            "https://translate.googleapis.com/translate_a/single"
            f"?client=gtx&sl=auto&tl={urllib.parse.quote(tl)}&dt=t&q={urllib.parse.quote(text)}"
        )
        req = urllib.request.Request(api_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            translated = "".join(seg[0] for seg in (data[0] or []) if seg and seg[0])
            if translated:
                return {"ok": True, "translated": translated}
    except Exception:
        pass

    # 2. Fallback: MyMemory keyless web API
    try:
        mm_url = f"https://api.mymemory.translated.net/get?q={urllib.parse.quote(text[:500])}&langpair=en|{urllib.parse.quote(tl)}"
        data = fetch_json(mm_url, timeout=8)
        translated = (data.get("responseData") or {}).get("translatedText") or ""
        if translated:
            return {"ok": True, "translated": translated}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}

    return {"ok": False, "error": "تعذرت الترجمة عبر الويب."}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIR), **kwargs)

    def end_headers(self):
        parsed_path = urllib.parse.urlparse(self.path).path.lower()
        if parsed_path.endswith((".html", ".js", ".mjs", ".css")) or parsed_path in ("", "/"):
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".svg": "image/svg+xml",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".ico": "image/x-icon",
        ".json": "application/json; charset=utf-8",
        ".woff2": "font/woff2",
    }

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        with state_lock:
            state["last_ping"] = time.time()
            state["has_client"] = True
            state["bye_at"] = None

        if parsed.path == "/api/ping":
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(b"ok")
            return

        if parsed.path == "/api/translate":
            qs = urllib.parse.parse_qs(parsed.query)
            text = (qs.get("q") or [""])[0].strip()[:4000]
            tl = (qs.get("tl") or ["ar"])[0]
            result = translate_web(text, tl) if text else {"ok": False, "translated": ""}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/api/local_file":
            qs = urllib.parse.parse_qs(parsed.query)
            tok = (qs.get("token") or [""])[0]
            with state_lock:
                fpath = local_file_tokens.pop(tok, None)
            if not fpath or not os.path.isfile(fpath):
                self.send_response(404)
                self.end_headers()
                return
            with open(fpath, "rb") as f:
                raw = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)
            return

        if parsed.path == "/api/comic/page":
            qs = urllib.parse.parse_qs(parsed.query)
            sid = (qs.get("session") or [""])[0]
            try:
                idx = int((qs.get("index") or ["-1"])[0])
            except ValueError:
                idx = -1
            raw, mime = read_comic_page(sid, idx)
            if raw is None:
                self.send_response(404)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "private, max-age=3600")
            self.end_headers()
            self.wfile.write(raw)
            return

        if parsed.path == "/api/fetch_genres":
            qs = urllib.parse.parse_qs(parsed.query)
            q = (qs.get("q") or [""])[0].strip()[:200]
            btype = (qs.get("type") or ["auto"])[0]
            result = fetch_genres_online(q, btype) if q else {"ok": False, "rawGenres": []}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return

        super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path == "/api/bye":
            with state_lock:
                state["bye_at"] = time.time()
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/comic/open":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            fname = Path((qs.get("name") or ["comic.cbr"])[0]).name
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(length)
            result = open_comic_archive(raw, fname)
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200 if result.get("ok") else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/comic/close":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            sid = (qs.get("session") or [""])[0]
            if sid:
                _cleanup_comic_session(sid)
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/save_file":
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            fname = Path((qs.get("name") or ["converted.epub"])[0]).name
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(length)
            result = save_file_native(fname, raw)
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/open_url":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 4096))
            try:
                url = (json.loads(raw.decode("utf-8")).get("url") or "").strip()
            except Exception:
                url = ""
            if url.startswith(("https://", "http://")):
                webbrowser.open(url)
            self.send_response(200)
            self.end_headers()
            return
        if path == "/api/pick_folder":
            result = pick_folder_native()
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/scan_folders":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 65536))
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            result = scan_watched_folders(body.get("folders") or [])
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/api/translate":
            length = int(self.headers.get("Content-Length") or "0")
            raw = self.rfile.read(min(length, 32768))
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = {}
            text = (body.get("q") or "").strip()[:4000]
            tl = body.get("tl") or "ar"
            result = translate_web(text, tl) if text else {"ok": False, "translated": ""}
            payload = json.dumps(result, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        self.send_response(404)
        self.end_headers()

    def log_message(self, format, *args):
        if args and len(args) >= 2 and str(args[1]).startswith(("4", "5")):
            super().log_message(format, *args)


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def watchdog_loop(httpd, idle_timeout=180.0, startup_grace=60.0):
    start_time = time.time()
    while True:
        time.sleep(1.5)
        now = time.time()
        with state_lock:
            has_client = state["has_client"]
            last_ping = state["last_ping"]
            bye_at = state["bye_at"]

        # If client explicitly sent /api/bye and no new ping arrived within 3.5s (not a page refresh)
        if bye_at is not None and (now - bye_at) > 3.5 and last_ping <= bye_at:
            print("Browser closed. Shutting down Book Reader server...")
            httpd.shutdown()
            return

        # If client connected before and stopped pinging for > idle_timeout
        if has_client and (now - last_ping) > idle_timeout:
            print("No active reader tab. Shutting down Book Reader server...")
            httpd.shutdown()
            return

        # If nobody ever opened the page within startup_grace
        if not has_client and (now - start_time) > startup_grace:
            print("Startup timeout reached with no open tab. Shutting down...")
            httpd.shutdown()
            return


def main():
    no_browser = "--no-browser" in sys.argv
    no_watchdog = "--no-watchdog" in sys.argv
    preferred_port = 8765
    for arg in sys.argv[1:]:
        if arg.isdigit():
            preferred_port = int(arg)

    try:
        httpd = ReusableTCPServer(("127.0.0.1", preferred_port), QuietHandler)
    except OSError:
        httpd = ReusableTCPServer(("127.0.0.1", 0), QuietHandler)

    port = httpd.server_address[1]
    url = f"http://127.0.0.1:{port}/index.html"
    print(f"Book Reader running at {url}")
    print("Server will automatically close when you close the reader tab.")

    if not no_watchdog:
        t = threading.Thread(target=watchdog_loop, args=(httpd,), daemon=True)
        t.start()

    if not no_browser:
        webbrowser.open(url)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Book Reader...")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
