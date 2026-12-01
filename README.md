# Shimi v0.3.1

**Shimi** is a lightweight desktop & web reader for **EPUB, PDF, CBR, and CBZ** — built for books, light novels, manga, and comics with bilingual **Arabic / English** UI support.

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

## Antivirus / SmartScreen Note

Pre-built Windows `.exe` packages created with PyInstaller without a paid Code Signing certificate may occasionally trigger false-positive warnings in some antivirus engines or Windows SmartScreen. You can always inspect the source code in this repository and run the app directly via Python (`python desktop_app.py` or `python server.py`).
