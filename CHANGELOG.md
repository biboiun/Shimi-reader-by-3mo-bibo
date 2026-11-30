# Changelog

## [v0.3] - 2026-12-01

### ✨ New Features
- **Auto-Discovery & Folder Sync (Desktop):**
  - Linked series folders remember their local disk path (`folderPath`) and automatically scan for newly added `.epub`, `.pdf`, `.cbr`, and `.cbz` files on startup, window focus, and every 15 seconds in the background (`/api/scan_folders`).
  - Added a **🔄 Sync Folder** button and **Auto-Synced Folder** badge inside series views, automatically inheriting series genres/metadata without overwriting existing reading progress or custom titles.
- **Custom Chapter Ordering:**
  - Added **⬆️ Move Up** and **⬇️ Move Down** buttons with `#1, #2...` order badges on every chapter/volume inside a series.
  - Custom order (`customOrder`) persists in IndexedDB, is included in JSON backups/restores, and is respected by Next/Previous volume navigation (`[` / `]` and end-of-volume banner).
  - Added a **🔢 Auto Order** reset button to restore natural alphanumeric sorting at any time.
- **Inline Chapter Renaming:**
  - Added a **✏️ Rename** button directly on each chapter/book row in the series list to customize its display title without altering the source file.

### 🐛 Fixes & Improvements
- Resolved leftover Git merge conflict markers across `desktop_app.py`, `index.html`, `app.js`, `readers.js`, `i18n.js`, `Shimi.spec`, and `README.md`.
- Fixed **➕ Add Volume** inside series to accept `.cbr` and `.cbz` comic archives in addition to `.pdf` and `.epub`.
- Preserved `ComicInfo.xml` genres (`comicGenres`) when importing series folders via `/api/pick_folder`.
- Fixed online genre mapping (`mapRawGenresToApp`) for `manga` lookups so AniList/MyAnimeList/J-Novel Club tags map properly and include `مانجا وكوميكس`.
- Fixed memory leak of temporary `local_file_tokens` in `server.py` by popping tokens once served.
- Completed missing English translations in `i18n.js` for comic converter and drop-zone hints.

### 📦 Desktop Build
- Built Windows desktop distribution (`dist/Shimi/Shimi.exe` and `dist/Shimi v0.3.zip`) in one-directory mode (`upx=False`) with embedded PE version metadata (`version_info.txt`) to minimize antivirus/VirusTotal false positives.
