# Shimi v0.3.6

<div dir="rtl">

**Shimi** هو قارئ خفيف وسريع متعدد المنصات (**ويندوز ديسكتوب، الويب، وأندرويد** للهواتف والتابلت والأجهزة القابلة للطي) يدعم صيغ **EPUB و PDF و CBR و CBZ** — مصمم للكتب واللايت نوفل والمانجا والكوميكس بواجهة ثنائية اللغة (**العربية / الإنجليزية**).

</div>

**Shimi** is a lightweight cross-platform reader for **Windows, Web, and Android (Phones, Tablets & Foldables)** supporting **EPUB, PDF, CBR, and CBZ** — built for books, light novels, manga, and comics with bilingual **Arabic / English** UI support.

---

<div dir="rtl">

## المميزات (بالعربية)

### 📖 القراءة والعرض
- **دعم الصيغ المتعددة:** `EPUB` و `PDF` و `CBR (RAR4/RAR5/7z)` و `CBZ (ZIP)`.
- **أوضاع القراءة:**
  - وضع **السكرول** (صفحة واحدة).
  - وضع **الكتاب ثلاثي الأبعاد (3D Flip)** مع دعم صفحة واحدة أو صفحتين، والاتجاهين (`RTL` و `LTR`)، وإزاحة الغلاف، واكتشاف الصفحات العريضة، وصوت تقليب الورق.
  - وضع **الويبتون / المانهوا** (تمرير عمودي متصل).
- **أدوات المانجا والكوميكس:**
  - استخراج بيانات `ComicInfo.xml` تلقائياً (العنوان، السلسلة، الكاتب، التصنيفات، واتجاه القراءة).
  - قص الهوامش البيضاء/الداكنة تلقائياً في ملفات الـ PDF والكوميكس.
  - تكبير وتحريك (`250%`)، عدسة مكبرة (`Z`)، التحكم في السطوع والتباين والتشبّع، وخفض توهج الصفحات ليلاً.
  - حفظ الصفحة الحالية كصورة (`📷`).

### 🔄 محول الكتب والـ OCR والترجمة الذكية (محدّث في v0.3.6)
- **ترجمة الصفحة والكتاب كاملاً بالذكاء الاصطناعي (`🌐✨`):** دعم **Gemini AI** (لجميع المنصات) و **FreeLLMAPI** (للويندوز والويب مع اختبار الاتصال والبوابة المخصصة)، مع تخطي الصور تلقائياً، وتحديد نطاق الصفحات، والوضع ثنائي اللغة، وتصدير الكتاب كاملاً كـ `EPUB` مترجم.
- **تحويل `PDF → EPUB` بتقنية الـ OCR** مع دعم **العربية والإنجليزية واليابانية** (الأفقية والعمودية `jpn_vert`) وتحديد نطاق الصفحات (`من ... إلى ...`)، وإمكانية التشغيل مباشرة على أي كتاب موجود في مكتبتك (`🔄`).
  - **✨ ذكاء اصطناعي Gemini AI OCR:** استخراج نصوص بدقة عالية جداً (~99%) للكتب العربية واليابانية والإنجليزية باستخدام مفتاح مجاني من Google AI Studio، مع الحفاظ على الأغلفة والرسومات كصور تلقائياً وتجاهل الزخارف وأرقام الصفحات.
  - **🔍 OCR محلي مجاني عالي الدقة:** يعمل بدون مفتاح عبر `Tesseract.js` ونماذج `tessdata_best` مع معالجة مسبقة للصورة وفلترة الزخارف وحماية صفحة الغلاف والرسومات.
- **تحويلات أخرى:** `EPUB → PDF`، و `CBR/CBZ → PDF`، و `CBR → CBZ` بدون فقدان جودة.
- **حذف واسترجاع صفحات الكتب (`🗑️` / `↩️📄`)** + **التحديث التلقائي المباشر** من نافذة `ℹ️ عني / About` للويندوز والأندرويد.

### 📚 إدارة المكتبة والمميزات الإضافية
- **حفظ تلقائي للمكتبة** (IndexedDB) مع مجلدات السلاسل والأغلفة وتقدم القراءة والإحصائيات.
- **مزامنة المجلدات تلقائياً** (ديسكتوب وأندرويد SAF): اكتشاف وإضافة الفصول/الكتب الجديدة تلقائياً دون فقدان التقدم.
- **ترتيب يدوي مخصص للفصول** (`⬆️` / `⬇️` أو السحب والإفلات `⋮⋮`) + **إعادة تسمية الفصول مباشرة** (`✏️`).
- **القراءة الصوتية (TTS)** + نافذة ترجمة سريعة + علامات مرجعية وتظليل وملاحظات (تصدير Markdown) + نسخ احتياطي واستعادة (JSON).
- **جلب بيانات وتصنيفات الكتب من الإنترنت** (J-Novel Club, AniList, MyAnimeList, Goodreads, Open Library, Google Books).
- **زر `ℹ️ عني / About`** في المكتبة والشريط العلوي لإعادة فتح نافذة التعريف في أي وقت (بينما تظهر الترحيبية تلقائياً في أول تشغيل فقط).

</div>

---

## Features (English)

### 📖 Reading & Display
- **Multi-Format Reading:** `EPUB`, `PDF`, `CBR (RAR4/RAR5/7z)`, and `CBZ (ZIP)`.
- **Reading Modes:**
  - Single-page **Scroll** mode.
  - Realistic **3D Book Flip** mode (Single / Double-page spread, RTL & LTR, Cover Offset, Smart Wide-Page Spread detection, page-turn sound).
  - Continuous vertical **Webtoon / Manhwa** strip mode.
- **Manga & Comic Tools:**
  - `ComicInfo.xml` metadata extraction (title, series, author, genres, reading direction).
  - Auto-crop white/dark margins for PDF & comics.
  - Zoom & Pan (`250%`), magnifying lens (`Z`), contrast & saturation controls, night anti-glare dim.
  - Export current page as image (`📷`).

### 🔄 Built-in Converter, AI Translation & OCR (Updated in v0.3.6)
- **AI Page & Whole-Book Translation (`🌐✨`):** supports **Gemini AI** (all platforms) and **FreeLLMAPI** (Windows & Web with custom Gateway URL & connection test), automatic image skipping, page/chapter range selection, bilingual mode, and full `EPUB` export.
- **`PDF → EPUB` with OCR** supporting **Arabic (`ara`), English (`eng`), and Japanese (`jpn` & `jpn_vert`)**, page range selection, and direct one-click Convert/OCR (`🔄`) on existing library books.
  - **✨ Gemini AI OCR:** ~99% accuracy OCR using a free Google AI Studio key (`gemini-3.5-flash-lite`), automatically preserving covers/illustrations as images and ignoring decorative ornaments/page numbers.
  - **🔍 Local High-Accuracy OCR:** Keyless OCR powered by `Tesseract.js v5` (`tessdata_best`) with canvas contrast preprocessing, garbage/ornament line filtering, and automatic cover/artwork preservation.
- **Other Conversions:** `EPUB → PDF`, `CBR/CBZ → PDF`, and lossless `CBR → CBZ`.
- **Delete & Restore Book Pages (`🗑️` / `↩️📄`)** + **One-Click Auto-Update** from `ℹ️ About` on Windows and Android.

### 📚 Library & Productivity
- **Local Library Persistence** (IndexedDB) with series folders, covers, reading progress, and reading stats.
- **Auto-Synced Series Folders** (Desktop & Android SAF): automatically detects and imports newly added chapters (`EPUB`, `PDF`, `CBR`, `CBZ`).
- **Custom Chapter Ordering & Inline Renaming:** reorder chapters/volumes (`⬆️` / `⬇️` or drag-and-drop `⋮⋮`) and rename chapter display titles directly from the series list.
- **Built-in Text-to-Speech (TTS)**, quick translation popup, bookmarks, highlights, Markdown notes export, and JSON backup/restore.
- **Online Metadata & Genre Lookup** (J-Novel Club, AniList, MyAnimeList, Goodreads, Open Library, Google Books).
- **About (`ℹ️`) Button:** Re-open the intro/about card anytime from the library or top toolbar (while auto-popup appears on first run only).

---

## Running from Source / التشغيل من المصدر

### 1. Desktop App (Recommended / الموصى به)
```bash
pip install -r requirements.txt
python desktop_app.py
```

### 2. Browser Mode / وضع المتصفح
```bash
python server.py
```
Or double-click `Start Book Reader.bat` on Windows.

## Building Windows Executable (.exe) / بناء نسخة الويندوز

```bash
pip install pyinstaller
python -m PyInstaller --clean --noconfirm Shimi.spec
```
The compiled application is generated in `dist/Shimi/Shimi.exe` (one-directory mode with UPX disabled to minimize antivirus false positives).

## Android App (Phones, Tablets & Foldables) / نسخة الأندرويد

The native Kotlin Android wrapper lives in [`android/`](./android) and shares the exact same reader engine with native Android bridges for:
- **Phones, Tablets & Foldables:** Mobile Bottom Sheet, touch Pinch-to-Zoom, fast GPU 2D page slide, touch magnifying lens, touch drag-to-reorder, Xiaomi/Android 15 notch-safe insets, and **Jetpack WindowManager** hinge/posture adaptation (`Book` & `Tabletop` modes).
- **Auto-Synced Folders (SAF):** Persistent folder access with automatic discovery of newly added chapters.
- **Native CBR (RAR4/RAR5/7z) Extractor:** Single-pass archive extraction via `7-Zip-JBinding-4Android` with `ComicInfo.xml` support.
- **Native Android TTS & File Export:** Android `TextToSpeech`, `Open With Shimi` intent filters, and SAF document export.

### Building the Android APK / بناء ملف الـ APK
- **GitHub Actions (No setup needed):** Go to the **Actions** tab → **Build Shimi Android APK** → download `Shimi-v0.3.6-Android-APK`.
- **Android Studio:** Open the `android/` directory and select **Build → Build APK(s)**.

## Antivirus / SmartScreen Note
Pre-built Windows `.exe` packages created with PyInstaller without a paid Code Signing certificate may occasionally trigger false-positive warnings in some antivirus engines or Windows SmartScreen. You can always inspect the source code in this repository and run the app directly via Python (`python desktop_app.py` or `python server.py`).
