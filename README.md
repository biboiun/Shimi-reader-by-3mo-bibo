<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 1fd73bbb6375c5758f5f5af12329a501d63f8a8a
# Shimi v0.3.1

**Shimi** is a lightweight cross-platform reader for **Windows, Web, and Android (Phones, Tablets & Foldables)** supporting **EPUB, PDF, CBR, and CBZ** — built for books, light novels, manga, and comics with bilingual **Arabic / English** UI support.

## Features

- **Multi-Format Reading:** EPUB, PDF, CBR (RAR4/RAR5/7z), and CBZ (ZIP).
- **Reading Modes:**
  - Single-page Scroll mode
  - Realistic 3D Book Flip mode (Single / Double-page spread, RTL & LTR, Cover Offset, Smart Wide-Page Spread detection, page-turn sound)
  - Continuous vertical **Webtoon / Manhwa** strip mode
- **Manga & Comic Tools:**
  - `ComicInfo.xml` metadata extraction (title, series, author, genres, reading direction)
  - Auto-crop white/dark margins for PDF & comics
  - Zoom & Pan (`250%`), magnifying lens (`Z`), contrast & saturation controls, night anti-glare dim
  - Export current page as image (`📷`)
- **Book & Library Management:**
  - Local library persistence (IndexedDB) with series folders, covers, reading progress, and reading stats
  - **Auto-Synced Series Folders** (Desktop): automatically detects and imports newly added books/chapters (`EPUB`, `PDF`, `CBR`, `CBZ`) from linked local folders
  - **Custom Chapter Ordering & Inline Renaming:** reorder chapters/volumes freely (`⬆️` / `⬇️`) and rename chapter display titles directly from the series list
  - Bookmarks, highlights, notes export (Markdown), and JSON backup/restore
  - Online metadata & genre lookup (J-Novel Club, AniList, MyAnimeList, Goodreads, Open Library, Google Books)
  - Built-in converter: `PDF ↔ EPUB`, `CBR/CBZ → PDF`, and `CBR → CBZ`
  - Built-in Text-to-Speech (TTS), translation popup, Focus mode (`F`), and custom themes (Light, Sepia, Dark, AMOLED)

## Running from Source

### 1. Desktop App (Recommended)
```bash
pip install -r requirements.txt
python desktop_app.py
```

### 2. Browser Mode
You can run the local server directly without `pywebview`:
```bash
python server.py
```
Or double-click `Start Book Reader.bat` on Windows.

## Building Windows Executable (.exe)

```bash
pip install pyinstaller
python -m PyInstaller --noconfirm Shimi.spec
```
The compiled application will be generated in `dist/Shimi/Shimi.exe` (one-directory mode with UPX disabled to minimize antivirus false positives).

## Android App (Phones, Tablets & Foldables)

The native Kotlin Android wrapper lives in the [`android/`](./android) folder and shares the exact same reader engine with native Android bridges for:
- **Phones, Tablets & Foldables:** Mobile Bottom Sheet, touch Pinch-to-Zoom, fast GPU 2D page slide, touch magnifying lens, touch drag-to-reorder, and **Jetpack WindowManager** hinge/posture adaptation (`Book` & `Tabletop` modes on Galaxy Z Fold / Pixel Fold).
- **Auto-Synced Folders (SAF):** Persistent folder access with automatic discovery of newly added chapters.
- **Native CBR (RAR4/RAR5/7z) Extractor:** Single-pass archive extraction via `7-Zip-JBinding-4Android` with `ComicInfo.xml` support.
- **Native Android TTS & File Export:** Uses Android `TextToSpeech`, `Open With Shimi` intent filters, and SAF document export.

### Building the Android APK
- **GitHub Actions (No setup needed):** Go to the **Actions** tab → **Build Shimi Android APK** → download the generated `Shimi-v0.3.1-Android-APK` artifact.
- **Android Studio:** Open the `android/` directory and select **Build → Build APK(s)**.

## Antivirus / SmartScreen Note

Pre-built Windows `.exe` packages created with PyInstaller without a paid Code Signing certificate may occasionally trigger false-positive warnings in some antivirus engines or Windows SmartScreen. You can always inspect the source code in this repository and run the app directly via Python (`python desktop_app.py` or `python server.py`).
<<<<<<< HEAD
=======
=======
# Shimi v0.3.1

**Shimi** is a lightweight cross-platform reader for **Windows, Web, and Android (Phones, Tablets & Foldables)** supporting **EPUB, PDF, CBR, and CBZ** — built for books, light novels, manga, and comics with bilingual **Arabic / English** UI support.

## Features

- **Multi-Format Reading:** EPUB, PDF, CBR (RAR4/RAR5/7z), and CBZ (ZIP).
- **Reading Modes:**
  - Single-page Scroll mode
  - Realistic 3D Book Flip mode (Single / Double-page spread, RTL & LTR, Cover Offset, Smart Wide-Page Spread detection, page-turn sound)
  - Continuous vertical **Webtoon / Manhwa** strip mode
- **Manga & Comic Tools:**
  - `ComicInfo.xml` metadata extraction (title, series, author, genres, reading direction)
  - Auto-crop white/dark margins for PDF & comics
  - Zoom & Pan (`250%`), magnifying lens (`Z`), contrast & saturation controls, night anti-glare dim
  - Export current page as image (`📷`)
- **Book & Library Management:**
  - Local library persistence (IndexedDB) with series folders, covers, reading progress, and reading stats
  - **Auto-Synced Series Folders** (Desktop): automatically detects and imports newly added books/chapters (`EPUB`, `PDF`, `CBR`, `CBZ`) from linked local folders
  - **Custom Chapter Ordering & Inline Renaming:** reorder chapters/volumes freely (`⬆️` / `⬇️`) and rename chapter display titles directly from the series list
  - Bookmarks, highlights, notes export (Markdown), and JSON backup/restore
  - Online metadata & genre lookup (J-Novel Club, AniList, MyAnimeList, Goodreads, Open Library, Google Books)
  - Built-in converter: `PDF ↔ EPUB`, `CBR/CBZ → PDF`, and `CBR → CBZ`
  - Built-in Text-to-Speech (TTS), translation popup, Focus mode (`F`), and custom themes (Light, Sepia, Dark, AMOLED)

## Running from Source

### 1. Desktop App (Recommended)
```bash
pip install -r requirements.txt
python desktop_app.py
```

### 2. Browser Mode
You can run the local server directly without `pywebview`:
```bash
python server.py
```
Or double-click `Start Book Reader.bat` on Windows.

## Building Windows Executable (.exe)

```bash
pip install pyinstaller
python -m PyInstaller --noconfirm Shimi.spec
```
The compiled application will be generated in `dist/Shimi/Shimi.exe` (one-directory mode with UPX disabled to minimize antivirus false positives).

## Android App (Phones, Tablets & Foldables)

The native Kotlin Android wrapper lives in the [`android/`](./android) folder and shares the exact same reader engine with native Android bridges for:
- **Phones, Tablets & Foldables:** Mobile Bottom Sheet, touch Pinch-to-Zoom, fast GPU 2D page slide, touch magnifying lens, touch drag-to-reorder, and **Jetpack WindowManager** hinge/posture adaptation (`Book` & `Tabletop` modes on Galaxy Z Fold / Pixel Fold).
- **Auto-Synced Folders (SAF):** Persistent folder access with automatic discovery of newly added chapters.
- **Native CBR (RAR4/RAR5/7z) Extractor:** Single-pass archive extraction via `7-Zip-JBinding-4Android` with `ComicInfo.xml` support.
- **Native Android TTS & File Export:** Uses Android `TextToSpeech`, `Open With Shimi` intent filters, and SAF document export.

### Building the Android APK
- **GitHub Actions (No setup needed):** Go to the **Actions** tab → **Build Shimi Android APK** → download the generated `Shimi-v0.3.1-Android-APK` artifact.
- **Android Studio:** Open the `android/` directory and select **Build → Build APK(s)**.

## Antivirus / SmartScreen Note

Pre-built Windows `.exe` packages created with PyInstaller without a paid Code Signing certificate may occasionally trigger false-positive warnings in some antivirus engines or Windows SmartScreen. You can always inspect the source code in this repository and run the app directly via Python (`python desktop_app.py` or `python server.py`).
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
>>>>>>> 1fd73bbb6375c5758f5f5af12329a501d63f8a8a
