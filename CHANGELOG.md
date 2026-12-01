# Changelog

<<<<<<< HEAD
## [v0.3.1] - 2026-12-01

### 📱 Android Port (Phones, Tablets & Foldables)
- Added native Kotlin Android app inside `android/` with automated GitHub Actions APK build (`.github/workflows/android-apk.yml`).
- Added unified `platform.js` bridge supporting Android SAF auto-synced folders (including nested subfolders), zero-copy binary file streaming (`/local-file`), chunked `1MB` uploads to prevent OOM on large files, single-pass `CBR/RAR5/7z` extraction, native `TextToSpeech`, `Open With Shimi` intent filters, and native `OkHttp` online lookup/translation.
- Added responsive mobile & tablet UI (`mobile.css`), Bottom Sheet quick tools, custom in-app dialogs, Pinch-to-Zoom, touch magnifying lens, touch chapter drag-to-reorder, fast GPU `Lite Slide` page flipping on phones, Android 15 Edge-to-Edge insets, true Immersive Mode, and **Jetpack WindowManager** Foldable (`Book` & `Tabletop` posture) support.
- Removed keyboard shortcuts UI from mobile/Android.

### 🐛 Bug Fixes
- **Fixed Deleted Series / Books Re-Appearing Automatically:**
  - Fixed a race condition where closing the delete confirmation dialog triggered `window.focus` and started `autoSyncWatchedFolders` before `seriesMeta` was removed.
  - Added deletion guards (`isDeletingLibraryItem`, `syncGeneration`, and `deletedFoldersSession`) and removed `seriesMeta` before deleting books so deleted series never re-import on their own.
  - Added `ignoredFiles` tracking inside `seriesMeta` so deleting an individual chapter/book from a synced folder prevents auto-sync from re-importing it.
- **Fixed Reorder Controls & Stale Cache in Desktop `.exe`:**
  - Disabled HTTP caching (`Cache-Control: no-cache, no-store, must-revalidate`) for `.html`, `.js`, and `.css` in `server.py` and added `?v=0.3.1` cache-busting so Edge WebView2 always loads the latest UI and scripts after an update.
  - Added **Drag & Drop (`⋮⋮`)** reordering alongside **⬆️ / ⬇️** buttons for chapters and books across series, standalone books, and category views.
  - Added a dedicated **Sort: Custom (`ترتيب: يدوي (مخصص)`)** option so manual reordering works reliably regardless of previous sort mode or ascending/descending order.
  - Prevented chapter drag-and-drop from triggering the full-screen file drop overlay.

---

=======
>>>>>>> 1fd73bbb6375c5758f5f5af12329a501d63f8a8a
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
