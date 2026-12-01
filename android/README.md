# Shimi for Android (v0.3.1)

نسخة أندرويد الكاملة من قارئ **Shimi** (`EPUB` / `PDF` / `CBR` / `CBZ`) مصممة للعمل على:
- **الموبايلات** (قائمة سفلية Bottom Sheet، إيماءات اللمس، Pinch-to-Zoom، عدسة التكبير باللمس، وسحب الفصول باللمس).
- **التابلت** (عرض صفحتين متقابلتين في الوضع الأفقي).
- **الأجهزة القابلة للطي / الفولد (Foldables)** مثل Galaxy Z Fold و Pixel Fold عبر **Jetpack WindowManager** (تعديل تلقائي لمفصلة الشاشة في وضع الكتاب `Book Posture` ووضع الطاولة `Tabletop Posture`).

## بناء ملف الـ APK بدون تثبيت برامج (عبر GitHub Actions)
1. ارفع المجلد على GitHub (مع مجلد `.github/workflows/android-apk.yml`).
2. افتح تبويب **Actions** في المستودع على GitHub وشغّل **Build Shimi Android APK**.
3. حمّل ملف `Shimi-v0.3.1-android-apk` الجاهز للتثبيت على هاتفك!

## أو البناء محلياً عبر Android Studio
1. افتح مجلد `Shimi-android` في **Android Studio**.
2. انتظر انتهاء مزامنة Gradle ثم اختر **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
