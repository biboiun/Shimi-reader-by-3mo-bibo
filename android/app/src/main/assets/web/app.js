<<<<<<< HEAD
(() => {
  const $ = (id) => document.getElementById(id);

  const els = {
    libraryBtn: $("libraryBtn"),
    addSeriesBtn: $("addSeriesBtn"),
    fileInput: $("fileInput"),
    folderInput: $("folderInput"),
    tocBtn: $("tocBtn"),
    searchBtn: $("searchBtn"),
    bookmarkPageBtn: $("bookmarkPageBtn"),
    notesBtn: $("notesBtn"),
    bookTitle: $("bookTitle"),
    pageBadge: $("pageBadge"),
    pageInput: $("pageInput"),
    totalPagesLabel: $("totalPagesLabel"),
    modeScrollBtn: $("modeScrollBtn"),
    modeFlipBtn: $("modeFlipBtn"),
    modeWebtoonBtn: $("modeWebtoonBtn"),
    flipOptions: $("flipOptions"),
    spreadSelect: $("spreadSelect"),
    flipDirSelect: $("flipDirSelect"),
    coverOffsetBtn: $("coverOffsetBtn"),
    soundBtn: $("soundBtn"),
    typoBtn: $("typoBtn"),
    typoPanel: $("typoPanel"),
    zoomControls: $("zoomControls"),
    zoomOutBtn: $("zoomOutBtn"),
    zoomLabel: $("zoomLabel"),
    zoomInBtn: $("zoomInBtn"),
    magnifierBtn: $("magnifierBtn"),
    magnifierLens: $("magnifierLens"),
    pdfCropBtn: $("pdfCropBtn"),
    exportPageBtn: $("exportPageBtn"),
    blankPagesBtn: $("blankPagesBtn"),
    blankPagesToast: $("blankPagesToast"),
    blankPagesMsg: $("blankPagesMsg"),
    restoreBlanksBtn: $("restoreBlanksBtn"),
    closeBlankToastBtn: $("closeBlankToastBtn"),
    ttsBtn: $("ttsBtn"),
    ttsPanel: $("ttsPanel"),
    ttsPlayBtn: $("ttsPlayBtn"),
    ttsStopBtn: $("ttsStopBtn"),
    ttsRateSlider: $("ttsRateSlider"),
    ttsRateVal: $("ttsRateVal"),
    ttsAutoNext: $("ttsAutoNext"),
    eyeCareBtn: $("eyeCareBtn"),
    eyeCarePanel: $("eyeCarePanel"),
    brightnessSlider: $("brightnessSlider"),
    blueLightSlider: $("blueLightSlider"),
    contrastSlider: $("contrastSlider"),
    saturationSlider: $("saturationSlider"),
    nightDimToggle: $("nightDimToggle"),
    resetFiltersBtn: $("resetFiltersBtn"),
    focusModeBtn: $("focusModeBtn"),
    statsBtn: $("statsBtn"),
    statsModal: $("statsModal"),
    closeStatsBtn: $("closeStatsBtn"),
    statsGrid: $("statsGrid"),
    statsBars: $("statsBars"),
    shortcutsBtn: $("shortcutsBtn"),
    shortcutsModal: $("shortcutsModal"),
    closeShortcutsBtn: $("closeShortcutsBtn"),
    fontFamilySelect: $("fontFamilySelect"),
    fontDecBtn: $("fontDecBtn"),
    fontIncBtn: $("fontIncBtn"),
    fontSizeVal: $("fontSizeVal"),
    lineDecBtn: $("lineDecBtn"),
    lineIncBtn: $("lineIncBtn"),
    lineHeightVal: $("lineHeightVal"),
    marginSelect: $("marginSelect"),
    dirSelect: $("dirSelect"),
    themeDots: document.querySelectorAll(".theme-dot"),
    fullscreenBtn: $("fullscreenBtn"),
    tocDrawer: $("tocDrawer"),
    searchDrawer: $("searchDrawer"),
    notesDrawer: $("notesDrawer"),
    drawerBackdrop: $("drawerBackdrop"),
    tocList: $("tocList"),
    searchInput: $("searchInput"),
    runSearchBtn: $("runSearchBtn"),
    searchStatus: $("searchStatus"),
    searchResults: $("searchResults"),
    notesList: $("notesList"),
    exportNotesBtn: $("exportNotesBtn"),
    readerMain: $("readerMain"),
    libraryScreen: $("libraryScreen"),
    continueBanner: $("continueBanner"),
    backupBtn: $("backupBtn"),
    restoreInput: $("restoreInput"),
    bookshelfSection: $("bookshelfSection"),
    folderPills: $("folderPills"),
    sortBySelect: $("sortBySelect"),
    sortOrderBtn: $("sortOrderBtn"),
    librarySearchScope: $("librarySearchScope"),
    librarySearchInput: $("librarySearchInput"),
    foldersContainer: $("foldersContainer"),
    categoryModal: $("categoryModal"),
    catModalTitle: $("catModalTitle"),
    closeCatModalBtn: $("closeCatModalBtn"),
    catSearchInput: $("catSearchInput"),
    addCustomCatBtn: $("addCustomCatBtn"),
    catSectionsContainer: $("catSectionsContainer"),
    cancelCatBtn: $("cancelCatBtn"),
    saveCatBtn: $("saveCatBtn"),
    loadingOverlay: $("loadingOverlay"),
    loadingText: $("loadingText"),
    scrollViewport: $("scrollViewport"),
    flipViewport: $("flipViewport"),
    bookFrame: $("bookFrame"),
    slotLeft: $("slotLeft"),
    slotRight: $("slotRight"),
    flipSheet: $("flipSheet"),
    flipFront: $("flipFront"),
    flipBack: $("flipBack"),
    flipShadow: $("flipShadow"),
    flipPrevBtn: $("flipPrevBtn"),
    flipNextBtn: $("flipNextBtn"),
    selectionPopover: $("selectionPopover"),
    addNoteBtn: $("addNoteBtn"),
    translateBtn: $("translateBtn"),
    copyTextBtn: $("copyTextBtn"),
    translateToast: $("translateToast"),
    translateToastBody: $("translateToastBody"),
    closeTranslateBtn: $("closeTranslateBtn"),
    nextVolumeBanner: $("nextVolumeBanner"),
    nextVolLabel: $("nextVolLabel"),
    nextVolBtn: $("nextVolBtn"),
    blueLightOverlay: $("blueLightOverlay"),
    seriesCustomFields: $("seriesCustomFields"),
    seriesCoverRow: $("seriesCoverRow"),
    editTitleLabel: $("editTitleLabel"),
    editTitleInput: $("editTitleInput"),
    moveSeriesRow: $("moveSeriesRow"),
    bookSeriesSelect: $("bookSeriesSelect"),
    addToSeriesInput: $("addToSeriesInput"),
    dailyGoalInput: $("dailyGoalInput"),
    dailyGoalFill: $("dailyGoalFill"),
    dailyGoalText: $("dailyGoalText"),
    introModal: $("introModal"),
    introLangBtn: $("introLangBtn"),
    langToggleBtn: $("langToggleBtn"),
    introTiktokBtn: $("introTiktokBtn"),
    introKofiBtn: $("introKofiBtn"),
    closeIntroBtn: $("closeIntroBtn"),
    openConverterBtn: $("openConverterBtn"),
    converterModal: $("converterModal"),
    closeConvBtn: $("closeConvBtn"),
    cancelConvBtn: $("cancelConvBtn"),
    convFileInput: $("convFileInput"),
    convLibrarySelect: $("convLibrarySelect"),
    convPdfModeRow: $("convPdfModeRow"),
    convPdfModeSelect: $("convPdfModeSelect"),
    convComicTargetRow: $("convComicTargetRow"),
    convComicTargetSelect: $("convComicTargetSelect"),
    convAddToLib: $("convAddToLib"),
    convProgressBar: $("convProgressBar"),
    convProgressFill: $("convProgressFill"),
    convStatusText: $("convStatusText"),
    saveConvAsBtn: $("saveConvAsBtn"),
    startConvertBtn: $("startConvertBtn"),
    seriesAuthorInput: $("seriesAuthorInput"),
    seriesYearInput: $("seriesYearInput"),
    seriesPublisherInput: $("seriesPublisherInput"),
    fetchTypeSelect: $("fetchTypeSelect"),
    fetchGenresBtn: $("fetchGenresBtn"),
    fetchStatusLabel: $("fetchStatusLabel"),
    seriesCoverInput: $("seriesCoverInput"),
    clearSeriesCoverBtn: $("clearSeriesCoverBtn"),
    seriesSynopsisInput: $("seriesSynopsisInput"),
    bookDetailsModal: $("bookDetailsModal"),
    bdTitle: $("bdTitle"),
    closeBdModalBtn: $("closeBdModalBtn"),
    bdCoverBox: $("bdCoverBox"),
    bdAuthor: $("bdAuthor"),
    bdYear: $("bdYear"),
    bdPublisher: $("bdPublisher"),
    bdPages: $("bdPages"),
    bdCats: $("bdCats"),
    bdSynopsis: $("bdSynopsis"),
    editBdMetaBtn: $("editBdMetaBtn"),
    deleteBdBookBtn: $("deleteBdBookBtn"),
    startReadingBtn: $("startReadingBtn"),
    deleteItemModalBtn: $("deleteItemModalBtn"),
    thumbsStrip: $("thumbsStrip"),
    thumbsBtn: $("thumbsBtn"),
    bottomBar: $("bottomBar"),
    progressSlider: $("progressSlider"),
    progressPct: $("progressPct"),
    dropOverlay: $("dropOverlay"),
    mobileMenuBtn: $("mobileMenuBtn"),
    mobileMenuSheet: $("mobileMenuSheet"),
    mobileSheetBackdrop: $("mobileSheetBackdrop"),
    mobileSheetGrid: $("mobileSheetGrid"),
    customDialogModal: $("customDialogModal"),
    customDialogTitle: $("customDialogTitle"),
    customDialogMsg: $("customDialogMsg"),
    customDialogInput: $("customDialogInput"),
    closeCustomDialogBtn: $("closeCustomDialogBtn"),
    customDialogCancelBtn: $("customDialogCancelBtn"),
    customDialogOkBtn: $("customDialogOkBtn"),
  };

  const state = {
    book: null,
    bookId: "",
    mode: localStorage.getItem("reader_mode") || "scroll",
    theme: localStorage.getItem("reader_theme") || "sepia",
    spreadPref: localStorage.getItem("reader_spread") || "auto",
    flipDir: localStorage.getItem("reader_flipDir") || "auto",
    coverOffset: false,
    fontSize: parseInt(localStorage.getItem("reader_fontSize") || "19", 10),
    lineHeight: parseFloat(localStorage.getItem("reader_lineHeight") || "1.75"),
    fontFamily: localStorage.getItem("reader_fontFamily") || '"Segoe UI", Tahoma, Arial, sans-serif',
    margin: localStorage.getItem("reader_margin") || "normal",
    dirSetting: "auto",
    currentPage: 0,
    isSpread: true,
    pageW: 500,
    pageH: 700,
    isFlipping: false,
    thumbsOpen: false,
    activeFolder: "ALL",
    activeCategoryFilter: "ALL",
    sortBy: localStorage.getItem("reader_sortBy") || "name",
    sortOrder: localStorage.getItem("reader_sortOrder") || "asc",
    librarySearchScope: "all",
    libraryQuery: "",
    editingCatBookId: "",
    editingCatFolderName: "",
    editingQueryName: "",
    editingIsArabic: false,
    editingCatFolderBooks: [],
    editingSeriesCover: null,
    editingCategories: new Set(),
    previewBookRecord: null,
    brightness: parseInt(localStorage.getItem("reader_brightness") || "100", 10),
    blueLight: parseInt(localStorage.getItem("reader_blueLight") || "0", 10),
    contrast: parseInt(localStorage.getItem("reader_contrast") || "100", 10),
    saturation: parseInt(localStorage.getItem("reader_saturation") || "100", 10),
    nightDim: localStorage.getItem("reader_nightDim") === "true",
    autoCrop: localStorage.getItem("reader_autoCrop") === "true",
    pdfZoom: 100,
    panX: 0,
    panY: 0,
    prevVolumeRecord: null,
    magnifierOn: false,
    magnifierZoom: 2.1,
    dailyGoal: parseInt(localStorage.getItem("reader_dailyGoal") || "25", 10),
    addingToSeriesName: "",
    activeBookFolder: "",
    keepBlanks: false,
    ttsPlaying: false,
    ttsRate: parseFloat(localStorage.getItem("reader_ttsRate") || "1.0"),
    lastTrackedKey: "",
    focusMode: false,
    nextVolumeRecord: null,
    customGenres: JSON.parse(localStorage.getItem("reader_customGenres") || "[]"),
    annotations: [],
    pendingSelection: null,
    scrollObserver: null,
    renderedScrollPages: new Set(),
  };

  /* =========================================================
     THEME, SOUND & TYPOGRAPHY
     ========================================================= */
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem("reader_theme", theme);
    document.body.classList.remove("theme-light", "theme-sepia", "theme-dark", "theme-amoled");
    document.body.classList.add(`theme-${theme}`);
    els.themeDots.forEach((dot) => dot.classList.toggle("active", dot.dataset.theme === theme));
    window.ShimiPlatform?.setSystemTheme(theme);
    if (state.book?.type === "pdf") refreshCurrentView();
  }

  /* Custom In-App Dialogs (Mobile & Desktop Friendly) */
  function showCustomDialog({ title, message, showInput = false, defaultValue = "", showCancel = true }) {
    return new Promise((resolve) => {
      if (!els.customDialogModal) {
        if (showInput) resolve(prompt(message, defaultValue));
        else if (showCancel) resolve(confirm(message));
        else { alert(message); resolve(true); }
        return;
      }
      els.customDialogTitle.textContent = title || L("تنبيه", "Notice");
      els.customDialogMsg.textContent = message || "";
      els.customDialogInput.hidden = !showInput;
      els.customDialogInput.value = defaultValue || "";
      els.customDialogCancelBtn.hidden = !showCancel;
      els.customDialogModal.hidden = false;
      if (showInput) setTimeout(() => els.customDialogInput.focus(), 60);

      const cleanup = (result) => {
        els.customDialogModal.hidden = true;
        els.customDialogOkBtn.removeEventListener("click", onOk);
        els.customDialogCancelBtn.removeEventListener("click", onCancel);
        els.closeCustomDialogBtn.removeEventListener("click", onCancel);
        els.customDialogInput.removeEventListener("keydown", onKey);
        resolve(result);
      };
      const onOk = () => cleanup(showInput ? els.customDialogInput.value : true);
      const onCancel = () => cleanup(showInput ? null : false);
      const onKey = (e) => {
        if (e.key === "Enter") onOk();
        else if (e.key === "Escape") onCancel();
      };
      els.customDialogOkBtn.addEventListener("click", onOk);
      els.customDialogCancelBtn.addEventListener("click", onCancel);
      els.closeCustomDialogBtn.addEventListener("click", onCancel);
      if (showInput) els.customDialogInput.addEventListener("keydown", onKey);
    });
  }
  const uiConfirm = (message, title = L("تأكيد", "Confirm")) => showCustomDialog({ title, message, showCancel: true });
  const uiPrompt = (message, defaultValue = "", title = L("تعديل", "Edit")) => showCustomDialog({ title, message, showInput: true, defaultValue, showCancel: true });
  const uiAlert = (message, title = L("تنبيه", "Notice")) => showCustomDialog({ title, message, showCancel: false });

  function updateSoundBtn() {
    els.soundBtn.textContent = PaperSound.enabled ? "🔊" : "🔇";
  }

  function syncTypoUI() {
    els.fontSizeVal.textContent = String(state.fontSize);
    els.lineHeightVal.textContent = state.lineHeight.toFixed(2);
    els.fontFamilySelect.value = state.fontFamily;
    els.marginSelect.value = state.margin;
    els.spreadSelect.value = state.spreadPref;
    els.flipDirSelect.value = state.flipDir;
  }

  function getEffectiveDirection() {
    if (state.dirSetting !== "auto") return state.dirSetting;
    return state.book?.defaultDirection || "ltr";
  }

  function getFlipDirection() {
    if (state.flipDir !== "auto") return state.flipDir;
    return getEffectiveDirection();
  }

  function getRenderOpts(extra = {}) {
    return {
      width: state.pageW,
      height: state.pageH,
      theme: state.theme,
      fontSize: state.fontSize,
      lineHeight: state.lineHeight,
      fontFamily: state.fontFamily,
      margin: state.margin,
      direction: getEffectiveDirection(),
      autoCrop: state.autoCrop,
      webtoon: state.mode === "webtoon",
      hideBlanks: !state.keepBlanks,
      annotations: state.annotations,
      ...extra,
    };
  }

  /* =========================================================
     READING STATS & TEXT-TO-SPEECH (TTS)
     ========================================================= */
  function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem("reader_stats") || '{"totalPages":0,"totalSeconds":0,"daily":{}}');
    } catch {
      return { totalPages: 0, totalSeconds: 0, daily: {} };
    }
  }

  function saveStats(st) {
    localStorage.setItem("reader_stats", JSON.stringify(st));
  }

  function recordPageRead(bookId, pageIdx) {
    const key = `${bookId}_${pageIdx}`;
    if (!bookId || state.lastTrackedKey === key) return;
    state.lastTrackedKey = key;
    const st = loadStats();
    const today = getTodayKey();
    st.totalPages = (st.totalPages || 0) + 1;
    st.daily[today] = st.daily[today] || { pages: 0, seconds: 0 };
    st.daily[today].pages += 1;
    saveStats(st);
  }

  setInterval(() => {
    if (state.book && !document.hidden) {
      const st = loadStats();
      const today = getTodayKey();
      st.totalSeconds = (st.totalSeconds || 0) + 15;
      st.daily[today] = st.daily[today] || { pages: 0, seconds: 0 };
      st.daily[today].seconds += 15;
      saveStats(st);
    }
  }, 15000);

  async function renderStatsModal() {
    const st = loadStats();
    const books = await ReaderStorage.getAllBooks();
    const completedCount = books.filter((b) => getBookStatus(b).key === "done").length;

    // Compute streak
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = d.toISOString().slice(0, 10);
      if (st.daily[k]?.pages > 0 || st.daily[k]?.seconds > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }

    const mins = Math.round((st.totalSeconds || 0) / 60);
    const todayPages = st.daily[getTodayKey()]?.pages || 0;
    const goal = Math.max(1, state.dailyGoal || 25);
    const goalPct = Math.min(100, Math.round((todayPages / goal) * 100));
    els.dailyGoalInput.value = String(goal);
    els.dailyGoalFill.style.width = `${goalPct}%`;
    els.dailyGoalText.textContent = L(
      `${todayPages} / ${goal} صفحة اليوم (${goalPct}%)`,
      `${todayPages} / ${goal} pages today (${goalPct}%)`
    );

    els.statsGrid.innerHTML = `
      <div class="stat-box"><div class="stat-val">${st.totalPages || 0}</div><div class="stat-lbl">${L("إجمالي الصفحات", "Total Pages")}</div></div>
      <div class="stat-box"><div class="stat-val">${mins} ${L("د", "m")}</div><div class="stat-lbl">${L("وقت القراءة", "Reading Time")}</div></div>
      <div class="stat-box"><div class="stat-val">🔥 ${streak}</div><div class="stat-lbl">${L("سلسلة الأيام", "Day Streak")}</div></div>
      <div class="stat-box"><div class="stat-val">${completedCount}</div><div class="stat-lbl">${L("كتب مكتملة", "Completed")}</div></div>
    `;

    // Last 7 days bar chart
    els.statsBars.innerHTML = "";
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const k = dt.toISOString().slice(0, 10);
      days.push({ label: k.slice(5), pages: st.daily[k]?.pages || 0 });
    }
    const maxP = Math.max(1, ...days.map((x) => x.pages));
    for (const day of days) {
      const col = document.createElement("div");
      col.className = "stat-bar-col";
      const hPct = Math.round((day.pages / maxP) * 76);
      col.innerHTML = `
        <div class="stat-bar-fill" style="height:${Math.max(3, hPct)}px" title="${day.pages} صفحة"></div>
        <span class="stat-bar-day">${day.label}</span>
      `;
      els.statsBars.appendChild(col);
    }
  }

  function stopTts() {
    state.ttsPlaying = false;
    if (window.ShimiPlatform) window.ShimiPlatform.ttsStop();
    else window.speechSynthesis?.cancel();
    els.ttsPlayBtn.textContent = L("▶ تشغيل", "▶ Play");
    els.ttsBtn.classList.remove("active-toggle");
  }

  async function speakCurrentPage() {
    const supported = window.ShimiPlatform ? window.ShimiPlatform.ttsSupported() : Boolean(window.speechSynthesis);
    if (!state.book || !supported) {
      uiAlert(L("الجهاز لا يدعم القراءة الصوتية.", "Speech synthesis is not supported."));
      return;
    }
    if (window.ShimiPlatform) window.ShimiPlatform.ttsStop();
    else window.speechSynthesis?.cancel();

    const text = await state.book.getPageText(state.currentPage);
    if (!text) {
      els.ttsPlayBtn.textContent = L("▶ تشغيل", "▶ Play");
      state.ttsPlaying = false;
      return;
    }
    state.ttsPlaying = true;
    els.ttsPlayBtn.textContent = L("⏸ إيقاف مؤقت", "⏸ Pause");
    els.ttsBtn.classList.add("active-toggle");

    const hasArabic = /[\u0600-\u06FF]/.test(text);
    const lang = hasArabic ? "ar-SA" : "en-US";
    const onEnd = () => {
      if (!state.ttsPlaying) return;
      if (els.ttsAutoNext.checked && state.currentPage + 1 < state.book.totalPages) {
        if (state.mode === "flip") turnPage(1).then(() => speakCurrentPage());
        else {
          goToPage(state.currentPage + 1);
          setTimeout(() => speakCurrentPage(), 350);
        }
      } else {
        stopTts();
      }
    };

    if (window.ShimiPlatform) {
      window.ShimiPlatform.ttsSpeak(text, lang, state.ttsRate, onEnd);
    } else {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = state.ttsRate;
      utter.onend = onEnd;
      window.speechSynthesis.speak(utter);
    }
  }

  /* =========================================================
     GENRES, NATURAL SORT & SERVER HEARTBEAT
     ========================================================= */
  const REGULAR_GENRES = [
    "روايات وأدب",
    "خيال علمي",
    "فانتازيا",
    "غموض وإثارة",
    "رعب",
    "تاريخ وسير ذاتية",
    "علوم وتقنية",
    "برمجة وحاسوب",
    "تطوير ذات وعلم نفس",
    "فلسفة وفكر",
    "دين وإسلاميات",
    "اقتصاد وأعمال",
    "تعليمي وأكاديمي",
    "مانجا وكوميكس",
    "شعر ومسرح",
    "فنون وتصميم",
    "سفر وجغرافيا",
  ];

  const LIGHT_NOVEL_GENRES = [
    "إيسيكاي (Isekai)",
    "شونين (Shounen)",
    "شوجو (Shoujo)",
    "سينين (Seinen)",
    "رومانسي (Romance)",
    "أكشن ومغامرات (Action)",
    "حريم (Harem)",
    "شريحة من الحياة (Slice of Life)",
    "مدرسي (School Life)",
    "كوميدي (Comedy)",
    "خارق للطبيعة (Supernatural)",
    "سحر وعوالم خيالية (Magic)",
    "تجسيد وتناسخ (Reincarnation)",
    "ألعاب وواقع افتراضي (LitRPG / VRMMO)",
    "فنون قتالية وزراعة (Xianxia / Martial Arts)",
    "درامي ونفسي (Psychological)",
    "رعب وبقاء (Dark / Survival)",
    "ميكا (Mecha)",
    "غموض وتحقيق (Mystery)",
    "تاريخي (Historical)",
  ];

  const naturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

  function compareSiblingsByOrder(a, b) {
    const ao = typeof a.customOrder === "number" ? a.customOrder : null;
    const bo = typeof b.customOrder === "number" ? b.customOrder : null;
    if (ao !== null && bo !== null && ao !== bo) return ao - bo;
    if (ao !== null && bo === null) return -1;
    if (ao === null && bo !== null) return 1;
    return naturalCollator.compare(a.title || a.fileName || "", b.title || b.fileName || "");
  }

  function compareBooks(a, b) {
    const dir = state.sortOrder === "desc" ? -1 : 1;
    if (state.sortBy === "custom") {
      return compareSiblingsByOrder(a, b) * dir;
    }
    if (state.sortBy === "recent") {
      return ((a.lastOpened || 0) - (b.lastOpened || 0)) * dir;
    }
    if (state.sortBy === "category") {
      const catA = (a.categories && a.categories[0]) || "zzz_بدون تصنيف";
      const catB = (b.categories && b.categories[0]) || "zzz_بدون تصنيف";
      const cmp = naturalCollator.compare(catA, catB);
      if (cmp !== 0) return cmp * dir;
    }
    if ((a.folder || "") && a.folder === b.folder) {
      return compareSiblingsByOrder(a, b) * dir;
    }
    return naturalCollator.compare(a.title || a.fileName || "", b.title || b.fileName || "") * dir;
  }

  async function saveCustomOrderList(ordered) {
    state.sortBy = "custom";
    state.sortOrder = "asc";
    localStorage.setItem("reader_sortBy", "custom");
    localStorage.setItem("reader_sortOrder", "asc");
    await Promise.all(
      ordered.map((item, i) => ReaderStorage.updateBookMeta(item.id, { customOrder: i }))
    );
    await renderBookshelf();
  }

  async function moveBookOrderInSeries(bookId, directionDelta, currentList) {
    const idx = currentList.findIndex((x) => x.id === bookId);
    if (idx === -1) return;
    const targetIdx = idx + directionDelta;
    if (targetIdx < 0 || targetIdx >= currentList.length) return;

    const ordered = [...currentList];
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(targetIdx, 0, moved);

    await saveCustomOrderList(ordered);
  }

  async function moveBookToIndex(fromBookId, toBookId, currentList) {
    const fromIdx = currentList.findIndex((x) => x.id === fromBookId);
    const toIdx = currentList.findIndex((x) => x.id === toBookId);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;

    const ordered = [...currentList];
    const [moved] = ordered.splice(fromIdx, 1);
    ordered.splice(toIdx, 0, moved);

    await saveCustomOrderList(ordered);
  }

  async function renameChapterInline(b) {
    const promptMsg = L(
      "اكتب الاسم الجديد للفصل / الكتاب:",
      "Enter new chapter / book display name:"
    );
    const nextTitle = await uiPrompt(promptMsg, b.title || b.fileName || "", L("تغيير الاسم", "Rename"));
    if (nextTitle === null) return;
    const trimmed = nextTitle.trim();
    if (!trimmed || trimmed === b.title) return;
    await ReaderStorage.updateBookMeta(b.id, { title: trimmed });
    if (state.bookId === b.id) {
      els.bookTitle.textContent = trimmed;
    }
    await renderBookshelf();
  }

  function applyEyeCare() {
    els.brightnessSlider.value = String(state.brightness);
    els.blueLightSlider.value = String(state.blueLight);
    if (els.contrastSlider) els.contrastSlider.value = String(state.contrast);
    if (els.saturationSlider) els.saturationSlider.value = String(state.saturation);
    if (els.nightDimToggle) els.nightDimToggle.checked = state.nightDim;
    els.readerMain.style.filter = `brightness(${state.brightness / 100}) contrast(${state.contrast / 100}) saturate(${state.saturation / 100})`;
    els.blueLightOverlay.style.background = `rgba(255, 145, 0, ${state.blueLight / 100})`;
    document.body.classList.toggle("manga-night-dim", state.nightDim);
  }

  function getBookStatus(b) {
    if (b.status === "done") return { key: "done", label: L("✓ مكتمل", "✓ Done"), cls: "status-done" };
    if (b.status === "plan") return { key: "plan", label: L("📌 لاحقاً", "📌 Plan"), cls: "status-plan" };
    if (b.totalPages > 1 && (b.lastPage || 0) >= b.totalPages - 1) return { key: "done", label: L("✓ مكتمل", "✓ Done"), cls: "status-done" };
    if ((b.lastPage || 0) > 0) return { key: "reading", label: L("قيد القراءة", "Reading"), cls: "status-reading" };
    return { key: "unread", label: L("لم يُقرأ", "Unread"), cls: "status-unread" };
  }

  function updateSortUI() {
    els.sortBySelect.value = state.sortBy;
    const isEn = window.ReaderI18n?.lang === "en";
    els.sortOrderBtn.textContent =
      state.sortOrder === "asc" ? (isEn ? "⬆️ Ascending" : "⬆️ تصاعدي") : (isEn ? "⬇️ Descending" : "⬇️ تنازلي");
  }

  /* =========================================================
     LIBRARY / BOOKSHELF (WITH FOLDERS & CATEGORIES)
     ========================================================= */
  let isDeletingLibraryItem = false;
  let syncGeneration = 0;
  const deletedFoldersSession = new Set();

  async function deleteSeries(folderName, booksInFolder) {
    isDeletingLibraryItem = true;
    try {
      const msg = L(
        `هل أنت متأكد من حذف سلسلة "${folderName}" وجميع كتبها (${booksInFolder.length} كتاب)؟`,
        `Delete series "${folderName}" and all ${booksInFolder.length} books inside it?`
      );
      if (!(await uiConfirm(msg, L("حذف السلسلة", "Delete Series")))) return;
      syncGeneration++;
      deletedFoldersSession.add(folderName);
      // Delete seriesMeta FIRST so any auto-sync stops watching this folder immediately
      await ReaderStorage.deleteSeriesMeta(folderName);
      await Promise.all(booksInFolder.map((b) => ReaderStorage.deleteBook(b.id)));
      if (state.activeFolder === folderName) state.activeFolder = "ALL";
      await renderBookshelf();
    } finally {
      setTimeout(() => { isDeletingLibraryItem = false; }, 600);
    }
  }

  async function deleteSingleBook(bookId, bookTitle) {
    isDeletingLibraryItem = true;
    try {
      const msg = L(
        `هل تريد حذف كتاب "${bookTitle}" من المكتبة؟`,
        `Delete "${bookTitle}" from your library?`
      );
      if (!(await uiConfirm(msg, L("حذف الكتاب", "Delete Book")))) return;
      syncGeneration++;
      const existingRec = await ReaderStorage.getBook(bookId);
      if (existingRec?.folder && existingRec.folder !== "كتب فردية") {
        const metaMap = await ReaderStorage.getAllSeriesMeta();
        const meta = metaMap.get(existingRec.folder);
        if (meta?.folderPath && existingRec.fileName) {
          const ignored = new Set(meta.ignoredFiles || []);
          ignored.add(existingRec.fileName);
          await ReaderStorage.saveSeriesMeta({
            ...meta,
            ignoredFiles: Array.from(ignored),
          });
        }
      }
      await ReaderStorage.deleteBook(bookId);
      await renderBookshelf();
    } finally {
      setTimeout(() => { isDeletingLibraryItem = false; }, 600);
    }
  }

  function createBookCard(b) {
    const card = document.createElement("div");
    card.className = "book-card";

    const coverBox = document.createElement("div");
    coverBox.className = "book-cover-box";
    if (b.coverDataUrl) {
      const img = document.createElement("img");
      img.src = b.coverDataUrl;
      img.alt = b.title;
      coverBox.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "book-cover-fallback";
      fb.textContent = b.title;
      coverBox.appendChild(fb);
    }

    const typeTag = document.createElement("span");
    typeTag.className = "book-type-tag";
    typeTag.textContent = b.type;
    coverBox.appendChild(typeTag);

    const catBtn = document.createElement("button");
    catBtn.className = "book-cat-btn";
    catBtn.title = "تحديد التصنيفات";
    catBtn.textContent = "🏷️";
    catBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCategoryModal(b);
    });
    coverBox.appendChild(catBtn);

    const delBtn = document.createElement("button");
    delBtn.className = "book-delete-btn";
    delBtn.title = "حذف من المكتبة";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSingleBook(b.id, b.title);
    });
    coverBox.appendChild(delBtn);

    const pct = b.totalPages > 1 ? Math.round(((b.lastPage || 0) / (b.totalPages - 1)) * 100) : 100;
    const info = document.createElement("div");
    info.className = "book-card-info";

    const catsHtml = (b.categories || [])
      .slice(0, 3)
      .map((c) => `<span class="book-cat-badge">${c}</span>`)
      .join("");

    info.innerHTML = `
      <div class="book-card-title" title="${b.title}">${b.title}</div>
      ${catsHtml ? `<div class="book-card-cats">${catsHtml}</div>` : ""}
      <div class="book-card-progress"><div style="width:${pct}%"></div></div>
      <div class="book-card-meta">صفحة ${(b.lastPage || 0) + 1} من ${b.totalPages || "?"} (${pct}%)</div>
    `;

    const openHandler = () => {
      if (!b.folder || b.folder === "كتب فردية") openBookDetails(b);
      else openStoredBook(b.id);
    };
    coverBox.addEventListener("click", openHandler);
    info.addEventListener("click", openHandler);

    card.appendChild(coverBox);
    card.appendChild(info);
    return card;
  }

  let draggedBookId = null;

  function createBookRow(b, siblingList = null, indexInList = -1) {
    const row = document.createElement("div");
    row.className = "book-row-card";

    if (siblingList && siblingList.length > 1) {
      row.draggable = true;
      row.dataset.bookId = b.id;
      const handle = document.createElement("span");
      handle.className = "chapter-drag-handle";
      handle.title = L("اسحب لإعادة الترتيب", "Drag to reorder");
      handle.textContent = "⋮⋮";
      handle.addEventListener("click", (e) => e.stopPropagation());

      // Touch drag-to-reorder for Mobile / Tablet / Foldable
      let touchHoverRow = null;
      handle.addEventListener("touchstart", (e) => {
        e.stopPropagation();
        draggedBookId = b.id;
        row.classList.add("dragging");
      }, { passive: true });
      handle.addEventListener("touchmove", (e) => {
        if (!draggedBookId) return;
        e.preventDefault();
        const t = e.touches[0];
        const target = document.elementFromPoint(t.clientX, t.clientY)?.closest(".book-row-card");
        if (touchHoverRow && touchHoverRow !== target) touchHoverRow.classList.remove("drag-over");
        if (target && target !== row && target.dataset.bookId) {
          target.classList.add("drag-over");
          touchHoverRow = target;
        }
      }, { passive: false });
      handle.addEventListener("touchend", () => {
        row.classList.remove("dragging");
        if (touchHoverRow) {
          touchHoverRow.classList.remove("drag-over");
          const targetId = touchHoverRow.dataset.bookId;
          touchHoverRow = null;
          if (targetId && draggedBookId && targetId !== draggedBookId) {
            const fromId = draggedBookId;
            draggedBookId = null;
            moveBookToIndex(fromId, targetId, siblingList);
            return;
          }
        }
        draggedBookId = null;
      });
      row.appendChild(handle);

      row.addEventListener("dragstart", (e) => {
        draggedBookId = b.id;
        row.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", b.id);
      });
      row.addEventListener("dragend", () => {
        draggedBookId = null;
        row.classList.remove("dragging");
      });
      row.addEventListener("dragover", (e) => {
        if (!draggedBookId || draggedBookId === b.id) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => {
        row.classList.remove("drag-over");
      });
      row.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        row.classList.remove("drag-over");
        if (draggedBookId && draggedBookId !== b.id) {
          const fromId = draggedBookId;
          draggedBookId = null;
          moveBookToIndex(fromId, b.id, siblingList);
        }
      });
    }

    const cover = document.createElement("div");
    cover.className = "book-row-cover";
    if (b.coverDataUrl) {
      const img = document.createElement("img");
      img.src = b.coverDataUrl;
      img.alt = b.title;
      cover.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "book-row-cover-fb";
      fb.textContent = b.type.toUpperCase();
      cover.appendChild(fb);
    }

    const pct = b.totalPages > 1 ? Math.round(((b.lastPage || 0) / (b.totalPages - 1)) * 100) : 100;
    const st = getBookStatus(b);
    const catsHtml = (b.categories || [])
      .slice(0, 4)
      .map((c) => `<span class="book-cat-badge">${T_GENRE(c)}</span>`)
      .join("");

    const orderBadge = siblingList && indexInList >= 0
      ? `<span class="chapter-order-badge">#${indexInList + 1}</span>`
      : "";

    const info = document.createElement("div");
    info.className = "book-row-info";
    info.innerHTML = `
      <div class="book-row-title-wrap">
        ${orderBadge}
        <div class="book-row-title" title="${b.title}">${b.title}</div>
      </div>
      ${catsHtml ? `<div class="book-card-cats">${catsHtml}</div>` : ""}
      <div class="book-row-meta">
        <span class="status-badge ${st.cls}">${st.label}</span>
        <span>${b.type.toUpperCase()}</span>
        <span>📅 ${b.year || L("غير محدد", "N/A")}</span>
        <span>${L(`صفحة ${(b.lastPage || 0) + 1} من ${b.totalPages || "?"}`, `Page ${(b.lastPage || 0) + 1} of ${b.totalPages || "?"}`)} (${pct}%)</span>
        <div class="book-row-progress"><div style="width:${pct}%"></div></div>
      </div>
    `;

    const actions = document.createElement("div");
    actions.className = "book-row-actions";

    if (siblingList && siblingList.length > 1) {
      const upBtn = document.createElement("button");
      upBtn.className = "btn btn-icon";
      upBtn.title = L("تحريك الفصل للأعلى", "Move chapter up");
      upBtn.textContent = "⬆️";
      upBtn.disabled = indexInList <= 0;
      upBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveBookOrderInSeries(b.id, -1, siblingList);
      });

      const downBtn = document.createElement("button");
      downBtn.className = "btn btn-icon";
      downBtn.title = L("تحريك الفصل للأسفل", "Move chapter down");
      downBtn.textContent = "⬇️";
      downBtn.disabled = indexInList >= siblingList.length - 1;
      downBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveBookOrderInSeries(b.id, 1, siblingList);
      });

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
    }

    const renameBtn = document.createElement("button");
    renameBtn.className = "btn btn-icon";
    renameBtn.title = L("تغيير اسم الفصل", "Rename chapter");
    renameBtn.textContent = "✏️";
    renameBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renameChapterInline(b);
    });
    actions.appendChild(renameBtn);

    const favBtn = document.createElement("button");
    favBtn.className = `btn btn-icon fav-btn ${b.favorite ? "is-fav" : ""}`;
    favBtn.title = b.favorite ? "إزالة من المفضلة" : "إضافة للمفضلة";
    favBtn.textContent = "⭐";
    favBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await ReaderStorage.updateBookMeta(b.id, { favorite: !b.favorite });
      renderBookshelf();
    });

    const planBtn = document.createElement("button");
    planBtn.className = `btn btn-icon ${st.key === "plan" ? "active-toggle" : ""}`;
    planBtn.title = st.key === "plan" ? "إزالة من أقرأه لاحقاً" : "إضافة لقائمة أقرأه لاحقاً";
    planBtn.textContent = "📌";
    planBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await ReaderStorage.updateBookMeta(b.id, { status: st.key === "plan" ? "" : "plan" });
      renderBookshelf();
    });

    const doneBtn = document.createElement("button");
    doneBtn.className = `btn btn-icon ${st.key === "done" ? "active-toggle" : ""}`;
    doneBtn.title = st.key === "done" ? "تحديد كغير مكتمل" : "تحديد كمكتمل";
    doneBtn.textContent = "✓";
    doneBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const nextStatus = st.key === "done" ? "reading" : "done";
      await ReaderStorage.updateBookMeta(b.id, { status: nextStatus });
      renderBookshelf();
    });

    const catBtn = document.createElement("button");
    catBtn.className = "btn btn-icon";
    catBtn.title = "تحديد التصنيفات";
    catBtn.textContent = "🏷️";
    catBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCategoryModal(b);
    });

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-icon";
    delBtn.title = "حذف من المكتبة";
    delBtn.textContent = "🗑";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSingleBook(b.id, b.title);
    });

    actions.appendChild(favBtn);
    actions.appendChild(planBtn);
    actions.appendChild(doneBtn);
    actions.appendChild(catBtn);
    actions.appendChild(delBtn);

    row.appendChild(cover);
    row.appendChild(info);
    row.appendChild(actions);
    row.addEventListener("click", () => {
      if (!b.folder || b.folder === "كتب فردية") openBookDetails(b);
      else openStoredBook(b.id);
    });
    return row;
  }

  function createFolderBookCard(folderName, filteredBooks, allFolderBooks, seriesMeta) {
    const card = document.createElement("div");
    card.className = "folder-book-card";

    if (seriesMeta?.coverDataUrl) {
      const coverWrap = document.createElement("div");
      coverWrap.className = "book-cover-box";
      const img = document.createElement("img");
      img.src = seriesMeta.coverDataUrl;
      img.alt = folderName;
      coverWrap.appendChild(img);
      card.appendChild(coverWrap);
    } else {
      const collage = document.createElement("div");
      collage.className = "folder-mini-collage";
      const previewBooks = filteredBooks.slice(0, 4);
      for (let i = 0; i < 4; i++) {
        const slot = document.createElement("div");
        slot.className = "mini-book-slot";
        const pb = previewBooks[i];
        if (pb) {
          if (pb.coverDataUrl) {
            const img = document.createElement("img");
            img.src = pb.coverDataUrl;
            img.alt = pb.title;
            slot.appendChild(img);
          } else {
            const fb = document.createElement("div");
            fb.className = "mini-book-fallback";
            fb.textContent = pb.title;
            slot.appendChild(fb);
          }
        }
        collage.appendChild(slot);
      }
      card.appendChild(collage);
    }

    const isSeriesFav = Boolean(seriesMeta?.favorite);
    const doneCount = allFolderBooks.filter((b) => getBookStatus(b).key === "done").length;
    const footer = document.createElement("div");
    footer.className = "folder-book-footer";
    footer.innerHTML = `
      <div class="folder-book-title-row">
        <span class="folder-book-name" title="${T_GENRE(folderName)}">📚 ${T_GENRE(folderName)}</span>
        <div class="btn-pair">
          <button class="btn btn-icon fav-btn folder-fav-btn ${isSeriesFav ? "is-fav" : ""}" title="${L("إضافة السلسلة للمفضلة", "Toggle Favorite")}">⭐</button>
          <button class="btn btn-icon folder-settings-btn" title="${L("إعدادات وتصنيفات السلسلة", "Series Settings")}">⚙️</button>
          <button class="btn btn-icon folder-delete-btn" title="${L("حذف السلسلة", "Delete Series")}">🗑</button>
        </div>
      </div>
      <div class="folder-book-sub">
        <span>${L(`${filteredBooks.length} كتاب (${doneCount} مكتمل)`, `${filteredBooks.length} books (${doneCount} done)`)}</span>
        <span>${seriesMeta?.year ? `📅 ${seriesMeta.year}` : L("اضغط للفتح ▾", "Click to open ▾")}</span>
      </div>
    `;

    footer.querySelector(".folder-fav-btn").addEventListener("click", async (e) => {
      e.stopPropagation();
      const nextFav = !isSeriesFav;
      await ReaderStorage.saveSeriesMeta({ ...(seriesMeta || { folderName }), folderName, favorite: nextFav });
      renderBookshelf();
    });
    footer.querySelector(".folder-settings-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openFolderCategoryModal(folderName, allFolderBooks);
    });
    footer.querySelector(".folder-delete-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSeries(folderName, allFolderBooks);
    });

    card.appendChild(footer);
    card.addEventListener("click", () => {
      state.activeFolder = folderName;
      renderBookshelf();
    });
    return card;
  }

  async function renderBookshelf() {
    const [allBooks, seriesMetaMap] = await Promise.all([
      ReaderStorage.getAllBooks(),
      ReaderStorage.getAllSeriesMeta(),
    ]);
    els.bookshelfSection.hidden = allBooks.length === 0;
    els.continueBanner.hidden = true;
    els.folderPills.innerHTML = "";
    els.foldersContainer.innerHTML = "";
    if (!allBooks.length) return;

    // Render Continue Reading Banner for most recently opened book
    const recent = allBooks.find((b) => getBookStatus(b).key === "reading") || allBooks[0];
    if (recent) {
      const pct = recent.totalPages > 1 ? Math.round(((recent.lastPage || 0) / (recent.totalPages - 1)) * 100) : 100;
      els.continueBanner.innerHTML = `
        <div class="continue-left">
          <div class="continue-cover">${recent.coverDataUrl ? `<img src="${recent.coverDataUrl}" alt="">` : ""}</div>
          <div class="continue-info">
            <span class="continue-tag">${L("▶ متابعة القراءة", "▶ Continue Reading")}</span>
            <span class="continue-title">${recent.title}</span>
            <span class="continue-sub">📚 ${T_GENRE(recent.folder || "كتب فردية")} • ${L(`صفحة ${(recent.lastPage || 0) + 1} من ${recent.totalPages || "?"}`, `Page ${(recent.lastPage || 0) + 1} of ${recent.totalPages || "?"}`)} (${pct}%)</span>
          </div>
        </div>
        <button class="btn btn-primary" id="continueReadBtn">${L("متابعة ➔", "Resume ➔")}</button>
      `;
      els.continueBanner.querySelector("#continueReadBtn").addEventListener("click", () => openStoredBook(recent.id));
      els.continueBanner.hidden = false;
    }

    updateSortUI();

    const folderMap = new Map();
    const catCountMap = new Map();
    let uncategorizedCount = 0;

    for (const b of allBooks) {
      const folder = b.folder || "كتب فردية";
      if (!folderMap.has(folder)) folderMap.set(folder, []);
      folderMap.get(folder).push(b);

      if (!b.categories || !b.categories.length) {
        uncategorizedCount++;
      } else {
        for (const c of b.categories) {
          catCountMap.set(c, (catCountMap.get(c) || 0) + 1);
        }
      }
    }

    // Category Pills Bar (replaces folder names with categories)
    const addCatPill = (key, label, count) => {
      const btn = document.createElement("button");
      btn.className = `folder-pill ${state.activeCategoryFilter === key ? "active" : ""}`;
      btn.textContent = `${label} (${count})`;
      btn.addEventListener("click", () => {
        state.activeCategoryFilter = key;
        renderBookshelf();
      });
      els.folderPills.appendChild(btn);
    };

    addCatPill("ALL", L("الكل", "All"), allBooks.length);
    const favCount = allBooks.filter((b) => b.favorite || seriesMetaMap.get(b.folder || "كتب فردية")?.favorite).length;
    if (favCount > 0) addCatPill("FAV", L("⭐ المفضلة", "⭐ Favorites"), favCount);
    const planCount = allBooks.filter((b) => b.status === "plan").length;
    if (planCount > 0) addCatPill("PLAN", L("📌 أقرأه لاحقاً", "📌 Plan to Read"), planCount);
    for (const [catName, count] of Array.from(catCountMap.entries()).sort((a, b) => naturalCollator.compare(a[0], b[0]))) {
      addCatPill(catName, `🏷️ ${T_GENRE(catName)}`, count);
    }
    if (uncategorizedCount > 0) {
      addCatPill("NONE", L("بدون تصنيف", "Uncategorized"), uncategorizedCount);
    }

    const q = state.libraryQuery.trim().toLowerCase();
    const scope = state.librarySearchScope;
    const catFilter = state.activeCategoryFilter;

    const filterBook = (b) => {
      if (catFilter === "FAV" && !b.favorite && !seriesMetaMap.get(b.folder || "كتب فردية")?.favorite) return false;
      if (catFilter === "PLAN" && b.status !== "plan") return false;
      if (catFilter === "NONE" && b.categories && b.categories.length > 0) return false;
      if (!["ALL", "NONE", "FAV", "PLAN"].includes(catFilter) && !(b.categories || []).includes(catFilter)) return false;

      if (!q) return true;
      const inTitle = (b.title || "").toLowerCase().includes(q);
      const inFolder = (b.folder || "كتب فردية").toLowerCase().includes(q);
      const inCats = (b.categories || []).some((c) => c.toLowerCase().includes(q));
      if (scope === "book") return inTitle;
      if (scope === "folder") return inFolder;
      if (scope === "category") return inCats;
      return inTitle || inFolder || inCats;
    };

    // If sorting by category, group books by primary category!
    if (state.sortBy === "category") {
      const baseList =
        state.activeFolder === "ALL" ? allBooks : folderMap.get(state.activeFolder) || [];
      const filtered = baseList.filter(filterBook);
      const catGroups = new Map();
      for (const b of filtered) {
        const cats = b.categories && b.categories.length ? b.categories : ["بدون تصنيف"];
        for (const c of cats) {
          if (!catGroups.has(c)) catGroups.set(c, []);
          catGroups.get(c).push(b);
        }
      }
      const sortedCatNames = Array.from(catGroups.keys()).sort((a, b) => {
        if (a === "بدون تصنيف") return 1;
        if (b === "بدون تصنيف") return -1;
        return naturalCollator.compare(a, b) * (state.sortOrder === "desc" ? -1 : 1);
      });

      for (const catName of sortedCatNames) {
        const booksInCat = catGroups.get(catName).sort(compareBooks);
        const group = document.createElement("div");
        group.className = "folder-group";
        const header = document.createElement("div");
        header.className = "folder-group-header";
        header.innerHTML = `
          <div class="folder-group-title">🏷️ ${catName}</div>
          <div class="folder-meta-right">
            <span class="folder-count">${booksInCat.length} كتاب</span>
            <span class="folder-chevron">▾</span>
          </div>
        `;
        header.addEventListener("click", () => group.classList.toggle("collapsed"));
        group.appendChild(header);

        const stacked = document.createElement("div");
        stacked.className = "books-stacked-list";
        booksInCat.forEach((b, idx) => stacked.appendChild(createBookRow(b, booksInCat, idx)));
        group.appendChild(stacked);
        els.foldersContainer.appendChild(group);
      }
      return;
    }

    // Show Folder Book Cards when viewing ALL folders (and either no filter, or searching specifically for folders)
    if (state.activeFolder === "ALL" && ((catFilter === "ALL" && !q) || (q && scope === "folder"))) {
      const folderGrid = document.createElement("div");
      folderGrid.className = "folder-books-grid";
      for (const [folderName, list] of folderMap.entries()) {
        if (q && scope === "folder" && !folderName.toLowerCase().includes(q)) continue;
        const filtered = list.filter(filterBook).sort(compareBooks);
        if (!filtered.length) continue;
        folderGrid.appendChild(createFolderBookCard(folderName, filtered, list, seriesMetaMap.get(folderName)));
      }
      els.foldersContainer.appendChild(folderGrid);
      return;
    }

    const visibleFolders =
      state.activeFolder === "ALL"
        ? Array.from(folderMap.entries())
        : [[state.activeFolder, folderMap.get(state.activeFolder) || []]];

    for (const [folderName, list] of visibleFolders) {
      const filtered = list.filter(filterBook).sort(compareBooks);
      if (!filtered.length) continue;

      const group = document.createElement("div");
      group.className = "folder-group";
      const header = document.createElement("div");
      header.className = "folder-group-header";
      const meta = seriesMetaMap.get(folderName);
      const hasLinkedFolder = Boolean(meta?.folderPath);
      const hasCustomOrder = list.some((b) => typeof b.customOrder === "number");
      header.innerHTML = `
        <div class="folder-group-title">
          ${state.activeFolder !== "ALL" ? `<button class="btn folder-back-btn">${L("→ رجوع للسلاسل", "← Back to Series")}</button>` : ""}
          <span>📚 ${T_GENRE(folderName)}</span>
          ${hasLinkedFolder ? `<span class="watched-folder-badge" title="${meta.folderPath}">🔄 ${L("مجلد متزامن تلقائياً", "Auto-Synced Folder")}</span>` : ""}
        </div>
        <div class="folder-meta-right">
          ${hasLinkedFolder ? `<button class="btn folder-sync-now-btn" title="${L("فحص المجلد الآن لاكتشاف أي فصول جديدة", "Scan folder now for new chapters")}">${L("🔄 تحديث المجلد", "🔄 Sync Folder")}</button>` : ""}
          ${hasCustomOrder ? `<button class="btn folder-reset-order-btn" title="${L("إعادة الترتيب التلقائي حسب الاسم", "Reset to automatic name order")}">${L("🔢 ترتيب تلقائي", "🔢 Auto Order")}</button>` : ""}
          <button class="btn folder-add-vol-btn" title="${L("إضافة جزء جديد لهذه السلسلة", "Add Volume")}">${L("➕ إضافة جزء", "➕ Add Volume")}</button>
          <button class="btn folder-settings-btn" title="${L("تحديد تصنيفات كتب هذه السلسلة", "Series Settings")}">${L("⚙️ إعدادات السلسلة", "⚙️ Series Settings")}</button>
          <button class="btn folder-delete-btn" title="${L("حذف السلسلة بالكامل", "Delete Series")}" style="color:#dc2626">${L("🗑 حذف السلسلة", "🗑 Delete Series")}</button>
          <span class="folder-count">${L(`${filtered.length} كتاب`, `${filtered.length} books`)}</span>
        </div>
      `;
      const backBtn = header.querySelector(".folder-back-btn");
      if (backBtn) {
        backBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.activeFolder = "ALL";
          renderBookshelf();
        });
      }
      const syncBtn = header.querySelector(".folder-sync-now-btn");
      if (syncBtn) {
        syncBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          syncBtn.disabled = true;
          await autoSyncWatchedFolders(true);
          syncBtn.disabled = false;
        });
      }
      const resetOrderBtn = header.querySelector(".folder-reset-order-btn");
      if (resetOrderBtn) {
        resetOrderBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          await Promise.all(list.map((b) => ReaderStorage.updateBookMeta(b.id, { customOrder: null })));
          await renderBookshelf();
        });
      }
      header.querySelector(".folder-add-vol-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        state.addingToSeriesName = folderName;
        els.addToSeriesInput.click();
      });
      header.querySelector(".folder-settings-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openFolderCategoryModal(folderName, list);
      });
      header.querySelector(".folder-delete-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        deleteSeries(folderName, list);
      });
      group.appendChild(header);

      if (meta && (meta.author || meta.year || meta.publisher)) {
        const pills = document.createElement("div");
        pills.className = "series-meta-pills";
        if (meta.author) pills.innerHTML += `<span class="series-meta-pill">${L("✍️ الكاتب:", "✍️ Author:")} <strong>${meta.author}</strong></span>`;
        if (meta.year) pills.innerHTML += `<span class="series-meta-pill">${L("📅 سنة الإصدار:", "📅 Year:")} <strong>${meta.year}</strong></span>`;
        if (meta.publisher) pills.innerHTML += `<span class="series-meta-pill">${L("🏢 دار النشر:", "🏢 Publisher:")} <strong>${meta.publisher}</strong></span>`;
        group.appendChild(pills);
      }
      if (meta?.synopsis) {
        const syn = document.createElement("div");
        syn.className = "series-synopsis-box";
        syn.textContent = meta.synopsis;
        group.appendChild(syn);
      }

      // Books stacked cleanly under each other!
      const stacked = document.createElement("div");
      stacked.className = "books-stacked-list";
      for (let i = 0; i < filtered.length; i++) {
        stacked.appendChild(createBookRow(filtered[i], filtered, i));
      }
      group.appendChild(stacked);
      els.foldersContainer.appendChild(group);
    }
  }

  /* Category & Series Settings Modal Logic */
  function mapRawGenresToApp(rawList, kind) {
    const lnMap = {
      isekai: "إيسيكاي (Isekai)",
      shounen: "شونين (Shounen)",
      shoujo: "شوجو (Shoujo)",
      seinen: "سينين (Seinen)",
      romance: "رومانسي (Romance)",
      action: "أكشن ومغامرات (Action)",
      adventure: "أكشن ومغامرات (Action)",
      harem: "حريم (Harem)",
      "slice of life": "شريحة من الحياة (Slice of Life)",
      school: "مدرسي (School Life)",
      comedy: "كوميدي (Comedy)",
      supernatural: "خارق للطبيعة (Supernatural)",
      fantasy: "سحر وعوالم خيالية (Magic)",
      magic: "سحر وعوالم خيالية (Magic)",
      reincarnation: "تجسيد وتناسخ (Reincarnation)",
      "video games": "ألعاب وواقع افتراضي (LitRPG / VRMMO)",
      "martial arts": "فنون قتالية وزراعة (Xianxia / Martial Arts)",
      drama: "درامي ونفسي (Psychological)",
      psychological: "درامي ونفسي (Psychological)",
      horror: "رعب وبقاء (Dark / Survival)",
      survival: "رعب وبقاء (Dark / Survival)",
      mecha: "ميكا (Mecha)",
      mystery: "غموض وتحقيق (Mystery)",
      historical: "تاريخي (Historical)",
    };
    const bookMap = {
      fiction: "روايات وأدب",
      literature: "روايات وأدب",
      "science fiction": "خيال علمي",
      "sci-fi": "خيال علمي",
      fantasy: "فانتازيا",
      mystery: "غموض وإثارة",
      thriller: "غموض وإثارة",
      horror: "رعب",
      history: "تاريخ وسير ذاتية",
      biography: "تاريخ وسير ذاتية",
      science: "علوم وتقنية",
      technology: "علوم وتقنية",
      computers: "برمجة وحاسوب",
      programming: "برمجة وحاسوب",
      "self-help": "تطوير ذات وعلم نفس",
      psychology: "تطوير ذات وعلم نفس",
      philosophy: "فلسفة وفكر",
      religion: "دين وإسلاميات",
      business: "اقتصاد وأعمال",
      economics: "اقتصاد وأعمال",
      education: "تعليمي وأكاديمي",
      comics: "مانجا وكوميكس",
      manga: "مانجا وكوميكس",
      poetry: "شعر ومسرح",
      drama: "شعر ومسرح",
      art: "فنون وتصميم",
      travel: "سفر وجغرافيا",
    };

    const mapped = new Set();
    const isLnOrManga = kind === "ln" || kind === "manga";
    const primaryMap = isLnOrManga ? lnMap : bookMap;
    const secondaryMap = isLnOrManga ? bookMap : lnMap;
    if (kind === "manga") mapped.add("مانجا وكوميكس");

    for (const raw of rawList || []) {
      const lower = raw.toLowerCase();
      let matched = false;
      for (const [k, v] of Object.entries(primaryMap)) {
        if (lower.includes(k)) { mapped.add(v); matched = true; }
      }
      if (!matched) {
        for (const [k, v] of Object.entries(secondaryMap)) {
          if (lower.includes(k)) { mapped.add(v); matched = true; }
        }
      }
    }
    return Array.from(mapped);
  }

  function openBookDetails(b) {
    state.previewBookRecord = b;
    els.bdTitle.textContent = b.title;
    els.bdAuthor.textContent = b.author || L("غير محدد", "Unknown");
    els.bdYear.textContent = b.year || L("غير محدد", "Unknown");
    els.bdPublisher.textContent = b.publisher || L("غير محدد", "Unknown");
    els.bdPages.textContent = L(
      `${b.totalPages || "?"} (وصلت لصفحة ${(b.lastPage || 0) + 1})`,
      `${b.totalPages || "?"} (at page ${(b.lastPage || 0) + 1})`
    );
    els.bdSynopsis.textContent = b.synopsis || L("لا توجد نبذة مضافة لهذا الكتاب بعد.", "No synopsis added yet.");

    els.bdCoverBox.innerHTML = b.coverDataUrl
      ? `<img src="${b.coverDataUrl}" alt="${b.title}">`
      : `<span>${b.title}</span>`;

    els.bdCats.innerHTML = (b.categories || []).length
      ? b.categories.map((c) => `<span class="book-cat-badge">${T_GENRE(c)}</span>`).join("")
      : `<span class="book-card-meta">${L("بدون تصنيفات", "No genres")}</span>`;

    els.startReadingBtn.textContent = (b.lastPage || 0) > 0
      ? L("📖 متابعة القراءة", "📖 Continue Reading")
      : L("📖 ابدأ القراءة", "📖 Start Reading");
    els.bookDetailsModal.hidden = false;
  }

  async function openCategoryModal(bookRecord) {
    state.editingCatBookId = bookRecord.id;
    state.editingCatFolderName = "";
    state.editingQueryName = bookRecord.title || bookRecord.fileName;
    state.editingIsArabic = /[\u0600-\u06FF]/.test((bookRecord.title || "") + " " + (bookRecord.fileName || ""));
    state.editingCatFolderBooks = [];
    state.editingCategories = new Set(bookRecord.categories || []);
    els.seriesCustomFields.hidden = false;
    els.seriesCoverRow.hidden = true;
    els.moveSeriesRow.hidden = false;

    const allBooks = await ReaderStorage.getAllBooks();
    const folders = Array.from(new Set(["كتب فردية", ...allBooks.map((b) => b.folder || "كتب فردية")]));
    els.bookSeriesSelect.innerHTML = "";
    for (const f of folders) {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      els.bookSeriesSelect.appendChild(opt);
    }
    els.bookSeriesSelect.value = bookRecord.folder || "كتب فردية";

    els.editTitleLabel.textContent = L("✏️ عنوان الكتاب", "✏️ Book Title");
    els.editTitleInput.value = bookRecord.title || "";
    els.seriesAuthorInput.value = bookRecord.author || "";
    els.seriesYearInput.value = bookRecord.year || "";
    els.seriesPublisherInput.value = bookRecord.publisher || "";
    els.seriesSynopsisInput.value = bookRecord.synopsis || "";
    els.fetchStatusLabel.textContent = "";
    els.catModalTitle.textContent = L(`تصنيفات وبيانات: ${bookRecord.title}`, `Info & Genres: ${bookRecord.title}`);
    els.catSearchInput.value = "";
    renderCategoryModalChips();
    els.categoryModal.hidden = false;
  }

  async function openFolderCategoryModal(folderName, booksInFolder) {
    state.editingCatBookId = "";
    state.editingCatFolderName = folderName;
    state.editingQueryName = folderName;
    state.editingIsArabic = booksInFolder.some((b) => /[\u0600-\u06FF]/.test((b.title || "") + " " + (b.fileName || "")));
    state.editingCatFolderBooks = booksInFolder.map((b) => b.id);
    const firstCats = booksInFolder[0]?.categories || [];
    const common = firstCats.filter((c) => booksInFolder.every((b) => (b.categories || []).includes(c)));
    state.editingCategories = new Set(common);

    const metaMap = await ReaderStorage.getAllSeriesMeta();
    const meta = metaMap.get(folderName) || {};
    state.editingSeriesCover = meta.coverDataUrl || null;
    els.seriesAuthorInput.value = meta.author || "";
    els.seriesYearInput.value = meta.year || "";
    els.seriesPublisherInput.value = meta.publisher || "";
    els.seriesSynopsisInput.value = meta.synopsis || "";
    els.clearSeriesCoverBtn.hidden = !state.editingSeriesCover;
    els.seriesCoverRow.hidden = false;
    els.moveSeriesRow.hidden = true;
    els.seriesCustomFields.hidden = false;
    els.editTitleLabel.textContent = L("✏️ اسم السلسلة", "✏️ Series Name");
    els.editTitleInput.value = folderName;
    els.fetchStatusLabel.textContent = "";

    els.catModalTitle.textContent = L(
      `⚙️ إعدادات سلسلة: ${folderName} (${booksInFolder.length} كتاب)`,
      `⚙️ Series Settings: ${folderName} (${booksInFolder.length} books)`
    );
    els.catSearchInput.value = "";
    renderCategoryModalChips();
    els.categoryModal.hidden = false;
  }

  function renderCategoryModalChips() {
    const q = els.catSearchInput.value.trim().toLowerCase();
    els.catSectionsContainer.innerHTML = "";

    const sections = [
      { title: L("📚 تصنيفات الكتب العادية (Regular Books)", "📚 Regular Book Genres"), items: REGULAR_GENRES },
      { title: L("✨ تصنيفات اللايت نوفل (Light Novels)", "✨ Light Novel Genres"), items: LIGHT_NOVEL_GENRES },
    ];
    if (state.customGenres.length) {
      sections.push({ title: L("🏷️ تصنيفات مخصصة", "🏷️ Custom Genres"), items: state.customGenres });
    }

    for (const sec of sections) {
      const matched = q ? sec.items.filter((x) => x.toLowerCase().includes(q) || T_GENRE(x).toLowerCase().includes(q)) : sec.items;
      if (!matched.length) continue;

      const wrap = document.createElement("div");
      const h = document.createElement("div");
      h.className = "cat-group-title";
      h.textContent = sec.title;
      wrap.appendChild(h);

      const grid = document.createElement("div");
      grid.className = "cat-chips-grid";
      for (const name of matched) {
        const chip = document.createElement("button");
        chip.className = `cat-chip ${state.editingCategories.has(name) ? "selected" : ""}`;
        chip.textContent = T_GENRE(name);
        chip.addEventListener("click", () => {
          if (state.editingCategories.has(name)) state.editingCategories.delete(name);
          else state.editingCategories.add(name);
          chip.classList.toggle("selected");
        });
        grid.appendChild(chip);
      }
      wrap.appendChild(grid);
      els.catSectionsContainer.appendChild(wrap);
    }
  }

  function showLibrary() {
    closeAllDrawers();
    els.typoPanel.hidden = true;
    els.selectionPopover.hidden = true;
    if (state.book) {
      state.book.cleanup();
      state.book = null;
    }
    state.bookId = "";
    state.nextVolumeRecord = null;
    state.prevVolumeRecord = null;
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.hidden = true;
    state.focusMode = false;
    stopTts();
    window.ShimiPlatform?.setKeepScreenOn(false);
    document.body.classList.remove("has-book", "has-thumbs", "focus-mode", "focus-reveal");
    els.focusModeBtn.classList.remove("active-toggle");
    els.focusModeBtn.hidden = true;
    els.zoomControls.hidden = true;
    els.magnifierBtn.hidden = true;
    els.magnifierLens.hidden = true;
    state.magnifierOn = false;
    document.body.classList.remove("magnifier-active");
    els.magnifierBtn.classList.remove("active-toggle");
    els.pdfCropBtn.hidden = true;
    els.exportPageBtn.hidden = true;
    els.blankPagesBtn.hidden = true;
    els.blankPagesToast.hidden = true;
    els.ttsBtn.hidden = true;
    els.ttsPanel.hidden = true;
    els.nextVolumeBanner.hidden = true;
    els.translateToast.hidden = true;
    els.thumbsStrip.hidden = true;
    state.thumbsOpen = false;
    els.scrollViewport.hidden = true;
    els.flipViewport.hidden = true;
    els.libraryScreen.hidden = false;
    els.libraryBtn.hidden = true;
    els.pageBadge.hidden = true;
    els.bottomBar.hidden = true;
    els.typoBtn.hidden = true;
    els.flipOptions.hidden = true;
    els.tocBtn.disabled = true;
    els.searchBtn.disabled = true;
    els.bookmarkPageBtn.disabled = true;
    els.notesBtn.disabled = true;
    els.bookTitle.textContent = L("المكتبة", "Library");
    renderBookshelf();
  }

  async function openNewFile(file) {
    if (!file) return;
    els.loadingText.textContent = L(`جاري فتح "${file.name}"...`, `Opening "${file.name}"...`);
    els.loadingOverlay.hidden = false;
    try {
      const buffer = await file.arrayBuffer();
      const id = `${file.name}_${file.size}`;
      const existing = await ReaderStorage.getBook(id);
      const book = await BookEngine.loadBuffer(buffer, file.name);
      const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

      await ReaderStorage.saveBook({
        id,
        fileName: file.name,
        title: book.title,
        type: book.type,
        folder: existing?.folder || "كتب فردية",
        categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
        author: existing?.author || book.author || "",
        year: existing?.year || book.year || "",
        publisher: existing?.publisher || book.publisher || "",
        synopsis: existing?.synopsis || book.synopsis || "",
        buffer,
        coverDataUrl,
        totalPages: book.totalPages,
        lastPage: existing?.lastPage || 0,
        lastOpened: Date.now(),
      });

      await activateBook(book, id, existing?.lastPage || 0);
    } catch (err) {
      console.error(err);
      alert(err.message || "حدث خطأ أثناء فتح الكتاب.");
    } finally {
      els.loadingOverlay.hidden = true;
    }
  }

  async function importFolderFiles(fileList) {
    const supported = Array.from(fileList || []).filter((f) => {
      const n = f.name.toLowerCase();
      return n.endsWith(".pdf") || n.endsWith(".epub") || n.endsWith(".cbr") || n.endsWith(".cbz");
    });
    if (!supported.length) {
      alert("لم يتم العثور على ملفات PDF أو EPUB أو CBR/CBZ داخل السلسلة المحددة.");
      return;
    }

    els.loadingOverlay.hidden = false;
    let imported = 0;
    for (let i = 0; i < supported.length; i++) {
      const file = supported[i];
      els.loadingText.textContent = `جاري استيراد (${i + 1} / ${supported.length}): ${file.name}`;
      try {
        const buffer = await file.arrayBuffer();
        const rel = file.webkitRelativePath || "";
        const parts = rel.split("/").filter(Boolean);
        const folderName = parts.length > 1 ? parts.slice(0, -1).join(" / ") : "سلسلة مستوردة";
        const id = `${folderName}_${file.name}_${file.size}`;
        const existing = await ReaderStorage.getBook(id);
        const book = await BookEngine.loadBuffer(buffer, file.name);
        const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

        await ReaderStorage.saveBook({
          id,
          fileName: file.name,
          title: book.title,
          type: book.type,
          folder: folderName,
          categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
          author: existing?.author || book.author || "",
          year: existing?.year || book.year || "",
          publisher: existing?.publisher || book.publisher || "",
          synopsis: existing?.synopsis || book.synopsis || "",
          buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: existing?.lastPage || 0,
          lastOpened: existing?.lastOpened || Date.now(),
        });
        book.cleanup();
        imported++;
      } catch (err) {
        console.warn("Skipped file:", file.name, err);
      }
    }

    els.loadingOverlay.hidden = true;
    state.activeFolder = "ALL";
    await renderBookshelf();
    if (imported > 0) {
      els.loadingText.textContent = `تم استيراد ${imported} كتاب بنجاح`;
    }
  }

  async function openStoredBook(id) {
    els.loadingText.textContent = L("جاري تحميل الكتاب من المكتبة...", "Loading book from library...");
    els.loadingOverlay.hidden = false;
    try {
      const record = await ReaderStorage.getBook(id);
      if (!record) return;
      const book = await BookEngine.loadBuffer(record.buffer, record.fileName);
      await ReaderStorage.updateBookMeta(id, { lastOpened: Date.now() });
      await activateBook(book, id, record.lastPage || 0);
    } catch (err) {
      console.error(err);
      alert(L("تعذر فتح الكتاب المحفوظ.", "Failed to open saved book."));
    } finally {
      els.loadingOverlay.hidden = true;
    }
  }

  async function activateBook(book, id, startPage) {
    if (state.book) state.book.cleanup();
    state.book = book;
    state.bookId = id;
    state.currentPage = startPage;
    state.dirSetting = "auto";
    state.keepBlanks = localStorage.getItem(`reader_keepBlanks_${id}`) === "true";
    els.dirSelect.value = "auto";
    els.blankPagesToast.hidden = true;
    els.blankPagesBtn.hidden = true;
    state.annotations = await ReaderStorage.getAnnotations(id);

    document.body.classList.add("has-book");
    window.ShimiPlatform?.setKeepScreenOn(true);
    els.libraryScreen.hidden = true;
    els.libraryBtn.hidden = false;
    els.pageBadge.hidden = false;
    els.bottomBar.hidden = false;
    els.bookTitle.textContent = book.title;
    els.typoBtn.hidden = book.type !== "epub";
    els.zoomControls.hidden = false;
    els.magnifierBtn.hidden = false;
    state.pdfZoom = 100;
    updateZoomLabel();
    els.pdfCropBtn.hidden = !(book.type === "pdf" || book.isComic);
    els.pdfCropBtn.classList.toggle("active-toggle", state.autoCrop);
    els.exportPageBtn.hidden = !(book.type === "pdf" || book.isComic);
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.hidden = !book.isComic;
    state.panX = 0;
    state.panY = 0;
    els.bookFrame.style.transform = "";
    els.bookFrame.classList.remove("zoom-pannable", "is-panning");
    state.coverOffset = book.isComic
      ? localStorage.getItem(`reader_coverOffset_${id}`) !== "false"
      : localStorage.getItem(`reader_coverOffset_${id}`) === "true";
    els.coverOffsetBtn.hidden = !book.isComic;
    els.coverOffsetBtn.classList.toggle("active-toggle", state.coverOffset);
    els.ttsBtn.hidden = Boolean(book.isComic);
    els.focusModeBtn.hidden = false;
    els.nextVolumeBanner.hidden = true;
    els.searchBtn.disabled = Boolean(book.isComic);
    els.bookmarkPageBtn.disabled = false;
    els.notesBtn.disabled = false;

    if (book.type === "pdf") {
      book.hideBlanks = !state.keepBlanks;
      const blankCount = await book.detectBlankPages();
      if (blankCount > 0) {
        els.blankPagesBtn.hidden = false;
        els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
        if (!state.keepBlanks) {
          els.blankPagesMsg.textContent = L(
            `تم اكتشاف وحذف ${blankCount} صفحة فارغة تلقائياً`,
            `Auto-removed ${blankCount} blank page(s)`
          );
          els.blankPagesToast.hidden = false;
        }
      }
    }

    // Find prev/next volume in same series & restore preferred reading mode per series/book
    state.nextVolumeRecord = null;
    state.prevVolumeRecord = null;
    const allBooks = await ReaderStorage.getAllBooks();
    const curRec = allBooks.find((x) => x.id === id);
    state.activeBookFolder = curRec?.folder && curRec.folder !== "كتب فردية" ? curRec.folder : "";
    const modeKey = state.activeBookFolder ? `reader_mode_s_${state.activeBookFolder}` : `reader_mode_b_${id}`;
    let preferredMode = localStorage.getItem(modeKey) || state.mode;
    if (preferredMode === "webtoon" && !book.isComic) preferredMode = "scroll";

    if (curRec?.folder) {
      const siblings = allBooks
        .filter((x) => (x.folder || "") === curRec.folder)
        .sort(compareSiblingsByOrder);
      const idx = siblings.findIndex((x) => x.id === id);
      if (idx > 0) state.prevVolumeRecord = siblings[idx - 1];
      if (idx !== -1 && idx + 1 < siblings.length) {
        state.nextVolumeRecord = siblings[idx + 1];
      }
    }

    buildToc();
    renderNotesList();
    setMode(preferredMode, true);

    if (book.type === "epub") {
      if ((book.blankCount || 0) > 0) {
        els.blankPagesBtn.hidden = false;
        els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
        if (!state.keepBlanks) {
          els.blankPagesMsg.textContent = L(
            `تم اكتشاف وحذف ${book.blankCount} صفحة فارغة تلقائياً`,
            `Auto-removed ${book.blankCount} blank page(s)`
          );
          els.blankPagesToast.hidden = false;
        }
      }
      ReaderStorage.updateBookMeta(id, { totalPages: book.totalPages });
    }
  }

  /* =========================================================
     INDICATORS, TOC, BOOKMARKS & NOTES
     ========================================================= */
  function updatePageIndicators() {
    if (!state.book) return;
    const total = state.book.totalPages;
    const current = Math.min(Math.max(0, state.currentPage), total - 1);
    state.currentPage = current;

    els.pageInput.value = String(current + 1);
    els.pageInput.max = String(total);
    els.totalPagesLabel.textContent = String(total);
    els.progressSlider.max = String(total);
    els.progressSlider.value = String(current + 1);

    const pct = total <= 1 ? 100 : Math.round((current / (total - 1)) * 100);
    els.progressPct.textContent = `${pct}%`;

    const isBookmarked = state.annotations.some((a) => a.type === "bookmark" && a.pageIndex === current);
    els.bookmarkPageBtn.classList.toggle("active-toggle", isBookmarked);

    if (state.thumbsOpen) {
      Array.from(els.thumbsStrip.children).forEach((el, idx) => {
        el.classList.toggle("active", idx === current);
      });
    }

    if (state.mode === "flip") {
      const spread = getSpreadIndices(current);
      const dir = getFlipDirection();
      const atStart = spread.base <= 0;
      const atEnd = spread.base + spread.step >= total;
      if (dir === "rtl") {
        els.flipNextBtn.disabled = atStart;
        els.flipPrevBtn.disabled = atEnd;
      } else {
        els.flipPrevBtn.disabled = atStart;
        els.flipNextBtn.disabled = atEnd;
      }
    }

    if (state.bookId) {
      recordPageRead(state.bookId, current);
      const spreadNow = state.mode === "flip" ? getSpreadIndices(current) : null;
      const isAtEnd = current >= total - 1 || (spreadNow && spreadNow.base + spreadNow.step >= total);
      const patch = { lastPage: current, totalPages: total };
      if (isAtEnd) patch.status = "done";
      ReaderStorage.updateBookMeta(state.bookId, patch);

      if (isAtEnd && state.nextVolumeRecord) {
        els.nextVolLabel.textContent = L(
          `انتهيت من هذا الجزء! التالي: ${state.nextVolumeRecord.title}`,
          `Volume finished! Next: ${state.nextVolumeRecord.title}`
        );
        els.nextVolumeBanner.hidden = false;
      } else {
        els.nextVolumeBanner.hidden = true;
      }
    }
  }

  function buildToc() {
    els.tocList.innerHTML = "";
    if (!state.book || !state.book.toc.length) {
      els.tocBtn.disabled = true;
      return;
    }
    els.tocBtn.disabled = false;
    for (const item of state.book.toc) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      li.innerHTML = `<span>${item.title}</span><span class="item-page">${item.pageIndex + 1}</span>`;
      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(item.pageIndex);
      });
      els.tocList.appendChild(li);
    }
  }

  function renderNotesList() {
    els.notesList.innerHTML = "";
    const sorted = [...state.annotations].sort((a, b) => a.pageIndex - b.pageIndex);
    if (!sorted.length) {
      els.notesList.innerHTML = `<li class="drawer-item"><span>${L(
        "لا توجد علامات أو ملاحظات بعد. حدد أي نص للتظليل أو اضغط 🔖 لحفظ الصفحة.",
        "No bookmarks or notes yet. Select text to highlight or click 🔖 to bookmark a page."
      )}</span></li>`;
      return;
    }
    for (const ann of sorted) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      const body = document.createElement("div");
      body.className = "note-body";

      if (ann.type === "bookmark") {
        body.innerHTML = `<span>${L(`🔖 علامة مرجعية — صفحة ${ann.pageIndex + 1}`, `🔖 Bookmark — Page ${ann.pageIndex + 1}`)}</span>`;
      } else {
        const quote = document.createElement("span");
        quote.className = "note-quote";
        quote.textContent = `"${ann.text.slice(0, 120)}${ann.text.length > 120 ? "…" : ""}"`;
        body.appendChild(quote);
        if (ann.note) {
          const comment = document.createElement("span");
          comment.className = "note-comment";
          comment.textContent = ann.note;
          body.appendChild(comment);
        }
      }

      const actions = document.createElement("div");
      actions.className = "btn-pair";
      const pageSpan = document.createElement("span");
      pageSpan.className = "item-page";
      pageSpan.textContent = String(ann.pageIndex + 1);

      const delBtn = document.createElement("button");
      delBtn.className = "btn btn-icon";
      delBtn.textContent = "🗑";
      delBtn.title = "حذف";
      delBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await ReaderStorage.deleteAnnotation(ann.id);
        state.annotations = state.annotations.filter((x) => x.id !== ann.id);
        renderNotesList();
        refreshCurrentView();
      });

      actions.appendChild(pageSpan);
      actions.appendChild(delBtn);
      li.appendChild(body);
      li.appendChild(actions);

      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(ann.pageIndex);
      });
      els.notesList.appendChild(li);
    }
  }

  /* =========================================================
     LAYOUT METRICS
     ========================================================= */
  function computeLayoutMetrics() {
    const rect = els.readerMain.getBoundingClientRect();
    const availW = Math.max(320, rect.width);
    const availH = Math.max(260, rect.height);

    if (state.mode === "webtoon") {
      state.isSpread = false;
      const z = state.pdfZoom / 100;
      state.pageW = Math.min(Math.floor(availW - 20), Math.round(780 * z));
      state.pageH = Math.floor(availH - 20);
    } else if (state.mode === "scroll") {
      state.isSpread = false;
      const z = state.book?.type === "pdf" || state.book?.isComic ? state.pdfZoom / 100 : 1;
      state.pageH = Math.floor((availH - 28) * z);
      state.pageW = Math.min(Math.floor((availW - 28) * z), Math.round(state.pageH * 0.78), Math.round(860 * z));
    } else {
      if (state.spreadPref === "single") state.isSpread = false;
      else if (state.spreadPref === "double") state.isSpread = availW >= 620;
      else state.isSpread = availW >= 880;

      if (state.isSpread) {
        const maxPerPageW = Math.floor((availW - 144) / 2);
        const maxPerPageH = Math.floor(availH - 40);
        state.pageH = maxPerPageH;
        state.pageW = Math.min(maxPerPageW, Math.round(maxPerPageH * 0.74), 600);
      } else {
        state.pageH = Math.floor(availH - 36);
        state.pageW = Math.min(Math.floor(availW - 104), Math.round(state.pageH * 0.74), 600);
      }
    }

    if (state.book?.type === "epub") {
      const prevTotal = state.book.totalPages || 1;
      const ratio = state.currentPage / Math.max(1, prevTotal - 1);
      state.book.paginate(state.pageW, state.pageH, getRenderOpts());
      if (prevTotal > 1 && state.book.totalPages > 1) {
        state.currentPage = Math.min(state.book.totalPages - 1, Math.max(0, Math.round(ratio * (state.book.totalPages - 1))));
      }
      buildToc();
    }
  }

  /* =========================================================
     MODE 1: SINGLE-PAGE SCROLL MODE
     ========================================================= */
  function renderScrollMode() {
    const isWebtoon = state.mode === "webtoon";
    els.flipViewport.hidden = true;
    els.scrollViewport.hidden = false;
    els.scrollViewport.classList.toggle("webtoon-mode", isWebtoon);

    if (state.scrollObserver) {
      state.scrollObserver.disconnect();
      state.scrollObserver = null;
    }
    state.renderedScrollPages.clear();
    els.scrollViewport.innerHTML = "";

    const frag = document.createDocumentFragment();
    for (let i = 0; i < state.book.totalPages; i++) {
      const slot = document.createElement("div");
      slot.className = "scroll-page-slot";
      slot.dataset.page = String(i);

      const card = document.createElement("div");
      card.className = "page-card";
      card.style.width = `${state.pageW}px`;
      if (!isWebtoon) card.style.height = `${state.pageH}px`;
      slot.appendChild(card);
      frag.appendChild(slot);
    }
    els.scrollViewport.appendChild(frag);

    const obsThreshold = isWebtoon ? 0.15 : 0.55;
    state.scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= obsThreshold) {
            const idx = parseInt(entry.target.dataset.page, 10);
            state.currentPage = idx;
            updatePageIndicators();
            ensureScrollWindowRendered(idx);
          }
        }
      },
      { root: els.scrollViewport, threshold: obsThreshold }
    );

    for (const child of els.scrollViewport.children) state.scrollObserver.observe(child);

    jumpScrollTo(state.currentPage, false);
    ensureScrollWindowRendered(state.currentPage);
    updatePageIndicators();
  }

  function ensureScrollWindowRendered(centerIdx) {
    if (!state.book) return;
    const isWebtoon = state.mode === "webtoon";
    const backBuf = isWebtoon ? 3 : 2;
    const fwdBuf = isWebtoon ? 5 : 2;
    const keepDist = isWebtoon ? 10 : 6;
    const minIdx = Math.max(0, centerIdx - backBuf);
    const maxIdx = Math.min(state.book.totalPages - 1, centerIdx + fwdBuf);

    for (const renderedIdx of Array.from(state.renderedScrollPages)) {
      if (renderedIdx < centerIdx - keepDist || renderedIdx > centerIdx + keepDist) {
        const slot = els.scrollViewport.children[renderedIdx];
        if (slot?.firstElementChild) slot.firstElementChild.innerHTML = "";
        state.renderedScrollPages.delete(renderedIdx);
      }
    }

    const opts = getRenderOpts();
    for (let i = minIdx; i <= maxIdx; i++) {
      if (state.renderedScrollPages.has(i)) continue;
      state.renderedScrollPages.add(i);
      const slot = els.scrollViewport.children[i];
      if (slot?.firstElementChild) state.book.renderPage(i, slot.firstElementChild, opts);
    }
  }

  function jumpScrollTo(pageIndex, smooth = true) {
    const target = els.scrollViewport.children[pageIndex];
    if (target) target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }

  /* =========================================================
     MODE 2: REALISTIC 3D BOOK FLIP + INTERACTIVE DRAG
     ========================================================= */
  function getWideSlotWidth() {
    const availW = Math.max(320, els.readerMain.getBoundingClientRect().width);
    const ideal = state.isSpread ? state.pageW * 2 : Math.floor(state.pageH * 1.48);
    return Math.max(state.pageW, Math.min(Math.floor(availW - 120), ideal));
  }

  function computeSpreadPartitions(upToIndex) {
    const total = state.book?.totalPages || 0;
    const target = Math.min(Math.max(0, upToIndex), Math.max(0, total - 1));
    const parts = [];
    let i = 0;
    while (i < total) {
      let step = 1;
      let isWide = Boolean(state.book?.isWidePage?.(i));
      if (!state.isSpread) {
        step = 1;
      } else if (state.coverOffset && i === 0) {
        step = 1;
      } else if (isWide) {
        step = 1;
      } else if (i + 1 < total && !state.book?.isWidePage?.(i + 1)) {
        step = 2;
      } else {
        step = 1;
      }
      parts.push({ base: i, step, isWide });
      if (i + step > target) break;
      i += step;
    }
    return parts;
  }

  function getSpreadIndices(pageIndex) {
    const dir = getFlipDirection();
    const total = state.book?.totalPages || 0;
    const clamped = Math.min(Math.max(0, pageIndex), Math.max(0, total - 1));

    if (!state.isSpread) {
      const isWide = Boolean(state.book?.isWidePage?.(clamped));
      return { left: -1, right: clamped, base: clamped, step: 1, solo: true, isWide };
    }

    if (state.book?.isComic) {
      const parts = computeSpreadPartitions(clamped);
      const cur = parts[parts.length - 1] || { base: clamped, step: 1, isWide: false };
      if (cur.step === 1) {
        return { left: -1, right: cur.base, base: cur.base, step: 1, solo: true, isWide: cur.isWide };
      }
      return dir === "rtl"
        ? { left: cur.base + 1, right: cur.base, base: cur.base, step: 2, solo: false, isWide: false }
        : { left: cur.base, right: cur.base + 1, base: cur.base, step: 2, solo: false, isWide: false };
    }

    if (state.coverOffset && clamped === 0) {
      return { left: -1, right: 0, base: 0, step: 1, solo: true, isWide: false };
    }
    const base = state.coverOffset
      ? (clamped % 2 === 1 ? clamped : Math.max(1, clamped - 1))
      : Math.floor(clamped / 2) * 2;
    if (base + 1 >= total) {
      return { left: -1, right: base, base, step: 1, solo: true, isWide: false };
    }
    return dir === "rtl"
      ? { left: base + 1, right: base, base, step: 2, solo: false, isWide: false }
      : { left: base, right: base + 1, base, step: 2, solo: false, isWide: false };
  }

  function getNextSpreadBase(pageIndex, deltaDirection) {
    const total = state.book?.totalPages || 0;
    if (!total) return -1;
    const cur = getSpreadIndices(pageIndex);
    if (deltaDirection > 0) {
      const next = cur.base + cur.step;
      return next < total ? next : -1;
    }
    if (cur.base <= 0) return -1;
    if (!state.isSpread) return cur.base - 1;
    if (state.book?.isComic) {
      const parts = computeSpreadPartitions(cur.base - 1);
      const prev = parts[parts.length - 1];
      return prev ? prev.base : Math.max(0, cur.base - 1);
    }
    if (state.coverOffset && cur.base === 1) return 0;
    return Math.max(0, cur.base - 2);
  }

  async function renderFlipMode() {
    els.scrollViewport.hidden = true;
    els.flipViewport.hidden = false;

    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const spread = getSpreadIndices(state.currentPage);
    els.bookFrame.classList.toggle("single-mode", spread.solo);
    els.bookFrame.classList.toggle("wide-spread-solo", spread.isWide);
    els.slotLeft.style.width = `${state.pageW}px`;
    els.slotLeft.style.height = `${state.pageH}px`;
    els.slotRight.style.width = `${spread.isWide ? getWideSlotWidth() : state.pageW}px`;
    els.slotRight.style.height = `${state.pageH}px`;

    await paintCurrentSpread();
    updatePageIndicators();
  }

  async function paintCurrentSpread() {
    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const spread = getSpreadIndices(state.currentPage);
    els.bookFrame.classList.toggle("single-mode", spread.solo);
    els.bookFrame.classList.toggle("wide-spread-solo", spread.isWide);
    els.slotLeft.style.width = `${state.pageW}px`;
    els.slotRight.style.width = `${spread.isWide ? getWideSlotWidth() : state.pageW}px`;

    const opts = getRenderOpts();
    const tasks = [state.book.renderPage(spread.right, els.slotRight, opts)];
    if (!spread.solo) tasks.push(state.book.renderPage(spread.left, els.slotLeft, opts));
    await Promise.all(tasks);

    // Smart background pre-rendering for PDF & Comics (deferred so UI thread stays 60fps)
    if (state.book.preRender) {
      const step = spread.step;
      const isLite = isLiteFlipDevice();
      setTimeout(() => {
        if (!state.book) return;
        state.book.preRender(spread.base + step, opts);
        if (!isLite) {
          state.book.preRender(spread.base + step + 1, opts);
          state.book.preRender(spread.base - 1, opts);
          state.book.preRender(spread.base - 2, opts);
        }
      }, 60);
    }
  }

  function isLiteFlipDevice() {
    return Boolean(window.ShimiPlatform?.isAndroid?.()) || window.innerWidth <= 900;
  }

  async function prepareFlipSheet(deltaDirection) {
    const dir = getFlipDirection();
    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const curSpread = getSpreadIndices(state.currentPage);
    if (state.book?.ensurePageMeta) {
      if (deltaDirection > 0) {
        const nb = curSpread.base + curSpread.step;
        await Promise.all([
          state.book.ensurePageMeta(nb),
          state.book.ensurePageMeta(nb + 1),
        ]);
      } else {
        await Promise.all([
          state.book.ensurePageMeta(curSpread.base - 1),
          state.book.ensurePageMeta(curSpread.base - 2),
        ]);
      }
    }

    const nextBase = getNextSpreadBase(state.currentPage, deltaDirection);
    if (nextBase < 0 || nextBase >= state.book.totalPages) return null;

    // On mobile/Android phones, skip heavy 3D triple-render and use fast GPU 2D slide
    if (isLiteFlipDevice()) {
      const slideSign = (dir === "rtl" ? 1 : -1) * (deltaDirection > 0 ? 1 : -1);
      return { nextBase, targetDeg: 0, liteSlide: true, slideSign };
    }

    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(nextBase),
        state.book.ensurePageMeta(nextBase + 1),
      ]);
    }
    const nextSpread = getSpreadIndices(nextBase);

    // When transitioning between different layouts (wide landscape <-> portrait spread <-> cover solo),
    // use a clean fade transition instead of 3D sheet flip to prevent any width/aspect glitch.
    const layoutMismatch = curSpread.solo !== nextSpread.solo || curSpread.isWide !== nextSpread.isWide;
    if (layoutMismatch) {
      return { nextBase, targetDeg: 0, fadeOnly: true };
    }

    const opts = getRenderOpts({ skipTextLayer: true });
    const isSingle = curSpread.solo;
    const flipFromLeftSide = !isSingle
      ? (dir === "ltr" && deltaDirection < 0) || (dir === "rtl" && deltaDirection > 0)
      : dir === "rtl" && deltaDirection < 0;

    const sheet = els.flipSheet;
    sheet.style.width = `${curSpread.isWide ? getWideSlotWidth() : state.pageW}px`;
    sheet.style.height = `${state.pageH}px`;
    sheet.style.transition = "none";

    if (isSingle) {
      sheet.style.left = "10px";
      sheet.style.right = "auto";
      sheet.style.transformOrigin = dir === "rtl" ? "right center" : "left center";
    } else if (flipFromLeftSide) {
      sheet.style.left = "10px";
      sheet.style.right = "auto";
      sheet.style.transformOrigin = "right center";
    } else {
      sheet.style.left = "auto";
      sheet.style.right = "10px";
      sheet.style.transformOrigin = "left center";
    }

    if (isSingle) {
      await Promise.all([
        state.book.renderPage(curSpread.right, els.flipFront, opts),
        state.book.renderPage(nextSpread.right, els.flipBack, opts),
        state.book.renderPage(nextSpread.right, els.slotRight, opts),
      ]);
    } else if (flipFromLeftSide) {
      await Promise.all([
        state.book.renderPage(curSpread.left, els.flipFront, opts),
        state.book.renderPage(nextSpread.right, els.flipBack, opts),
        state.book.renderPage(nextSpread.left, els.slotLeft, opts),
      ]);
    } else {
      await Promise.all([
        state.book.renderPage(curSpread.right, els.flipFront, opts),
        state.book.renderPage(nextSpread.left, els.flipBack, opts),
        state.book.renderPage(nextSpread.right, els.slotRight, opts),
      ]);
    }

    const targetDeg = isSingle
      ? dir === "rtl"
        ? deltaDirection > 0 ? 180 : -180
        : deltaDirection > 0 ? -180 : 180
      : flipFromLeftSide ? 180 : -180;
    return { nextBase, targetDeg, fadeOnly: false };
  }

  async function turnPage(deltaDirection) {
    if (!state.book || state.isFlipping) return;
    state.isFlipping = true;

    const prep = await prepareFlipSheet(deltaDirection);
    if (!prep) {
      state.isFlipping = false;
      return;
    }

    PaperSound.play();
    if (prep.liteSlide) {
      const baseEl = els.bookFrame.querySelector(".book-pages-base");
      if (baseEl) {
        baseEl.style.transition = "transform 0.13s ease-out, opacity 0.13s ease-out";
        baseEl.style.transform = `translate3d(${prep.slideSign * 26}px, 0, 0)`;
        baseEl.style.opacity = "0.25";
        await new Promise((r) => setTimeout(r, 130));
      }
      state.currentPage = prep.nextBase;
      await paintCurrentSpread();
      if (baseEl) {
        baseEl.style.transition = "none";
        baseEl.style.transform = `translate3d(${-prep.slideSign * 22}px, 0, 0)`;
        void baseEl.offsetWidth;
        baseEl.style.transition = "transform 0.16s ease-out, opacity 0.16s ease-out";
        baseEl.style.transform = "translate3d(0, 0, 0)";
        baseEl.style.opacity = "1";
      }
      state.isFlipping = false;
      updatePageIndicators();
      return;
    }
    if (prep.fadeOnly) {
      els.bookFrame.classList.add("is-fading");
      await new Promise((r) => setTimeout(r, 110));
      state.currentPage = prep.nextBase;
      await paintCurrentSpread();
      els.bookFrame.classList.remove("is-fading");
      state.isFlipping = false;
      updatePageIndicators();
      return;
    }

    const sheet = els.flipSheet;
    sheet.style.transform = "rotateY(0deg)";
    els.flipShadow.style.opacity = "0.2";
    sheet.hidden = false;
    void sheet.offsetWidth;

    sheet.style.transition = "transform 0.56s cubic-bezier(0.645, 0.045, 0.355, 1.000)";
    sheet.style.transform = `rotateY(${prep.targetDeg}deg)`;
    els.flipShadow.style.opacity = "0.85";

    await new Promise((resolve) => {
      const done = () => {
        sheet.removeEventListener("transitionend", done);
        resolve();
      };
      sheet.addEventListener("transitionend", done);
      setTimeout(done, 620);
    });

    state.currentPage = prep.nextBase;
    await paintCurrentSpread();
    sheet.hidden = true;
    state.isFlipping = false;
    updatePageIndicators();
  }

  /* Interactive Drag-to-Flip on Book Frame */
  let dragState = null;

  els.bookFrame.addEventListener("pointerdown", async (e) => {
    if (state.mode !== "flip" || !state.book || state.isFlipping) return;
    if (e.button !== 0) return;

    const rect = els.bookFrame.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const isLeftHalf = relX < rect.width / 2;
    const edgeThreshold = Math.min(90, rect.width * 0.22);
    const nearLeftEdge = relX < edgeThreshold;
    const nearRightEdge = rect.width - relX < edgeThreshold;

    if (!nearLeftEdge && !nearRightEdge) return; // Allow normal text selection in center

    const dir = getFlipDirection();
    const delta = isLeftHalf ? (dir === "rtl" ? 1 : -1) : (dir === "rtl" ? -1 : 1);

    dragState = {
      startX: e.clientX,
      delta,
      prepared: null,
      active: false,
    };
  });

  window.addEventListener("pointermove", async (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    if (!dragState.active && Math.abs(dx) > 10) {
      // Only start drag-flip if user didn't select text
      if (window.getSelection()?.toString().trim()) {
        dragState = null;
        return;
      }
      dragState.active = true;
      state.isFlipping = true;
      dragState.prepared = await prepareFlipSheet(dragState.delta);
      if (!dragState.prepared) {
        state.isFlipping = false;
        dragState = null;
        return;
      }
      if (dragState.prepared.liteSlide) {
        const prep = dragState.prepared;
        dragState = null;
        PaperSound.play();
        const baseEl = els.bookFrame.querySelector(".book-pages-base");
        if (baseEl) {
          baseEl.style.transition = "transform 0.13s ease-out, opacity 0.13s ease-out";
          baseEl.style.transform = `translate3d(${prep.slideSign * 26}px, 0, 0)`;
          baseEl.style.opacity = "0.25";
          await new Promise((r) => setTimeout(r, 130));
        }
        state.currentPage = prep.nextBase;
        await paintCurrentSpread();
        if (baseEl) {
          baseEl.style.transition = "none";
          baseEl.style.transform = `translate3d(${-prep.slideSign * 22}px, 0, 0)`;
          void baseEl.offsetWidth;
          baseEl.style.transition = "transform 0.16s ease-out, opacity 0.16s ease-out";
          baseEl.style.transform = "translate3d(0, 0, 0)";
          baseEl.style.opacity = "1";
        }
        state.isFlipping = false;
        updatePageIndicators();
        return;
      }
      if (dragState.prepared.fadeOnly) {
        const nextBase = dragState.prepared.nextBase;
        dragState = null;
        PaperSound.play();
        els.bookFrame.classList.add("is-fading");
        await new Promise((r) => setTimeout(r, 110));
        state.currentPage = nextBase;
        await paintCurrentSpread();
        els.bookFrame.classList.remove("is-fading");
        state.isFlipping = false;
        updatePageIndicators();
        return;
      }
      els.flipSheet.style.transition = "none";
      els.flipSheet.hidden = false;
    }

    if (dragState?.active && dragState.prepared) {
      const { targetDeg } = dragState.prepared;
      const progress = Math.min(1, Math.max(0, (targetDeg > 0 ? dx : -dx) / state.pageW));
      els.flipSheet.style.transform = `rotateY(${progress * targetDeg}deg)`;
      els.flipShadow.style.opacity = String(0.2 + Math.sin(progress * Math.PI) * 0.75);
      dragState.progress = progress;
    }
  });

  window.addEventListener("pointerup", async () => {
    if (!dragState) return;
    const ds = dragState;
    dragState = null;

    if (!ds.active) return; // Normal click handled by slot click if needed
    if (!ds.prepared) {
      state.isFlipping = false;
      return;
    }

    const complete = (ds.progress || 0) >= 0.22;
    const sheet = els.flipSheet;
    sheet.style.transition = "transform 0.32s ease-out";
    sheet.style.transform = `rotateY(${complete ? ds.prepared.targetDeg : 0}deg)`;
    if (complete) PaperSound.play();

    await new Promise((r) => setTimeout(r, 340));
    if (complete) state.currentPage = ds.prepared.nextBase;
    await paintCurrentSpread();
    sheet.hidden = true;
    state.isFlipping = false;
    updatePageIndicators();
  });

  /* =========================================================
     THUMBNAILS STRIP
     ========================================================= */
  function toggleThumbnails() {
    if (!state.book) return;
    state.thumbsOpen = !state.thumbsOpen;
    document.body.classList.toggle("has-thumbs", state.thumbsOpen);
    els.thumbsStrip.hidden = !state.thumbsOpen;
    els.thumbsBtn.classList.toggle("active-toggle", state.thumbsOpen);

    if (state.thumbsOpen) {
      buildThumbnailsStrip();
    }
    refreshCurrentView();
  }

  function buildThumbnailsStrip() {
    els.thumbsStrip.innerHTML = "";
    const total = state.book.totalPages;
    for (let i = 0; i < total; i++) {
      const item = document.createElement("div");
      item.className = `thumb-item ${i === state.currentPage ? "active" : ""}`;
      if (state.book.type === "pdf" || state.book.isComic) {
        const c = document.createElement("canvas");
        item.appendChild(c);
        if (i < 30 || Math.abs(i - state.currentPage) < 15) {
          state.book.renderThumbnail(i, c);
        }
      }
      const lbl = document.createElement("span");
      lbl.className = "thumb-label";
      lbl.textContent = String(i + 1);
      item.appendChild(lbl);
      item.addEventListener("click", () => goToPage(i));
      els.thumbsStrip.appendChild(item);
    }
    const activeThumb = els.thumbsStrip.children[state.currentPage];
    if (activeThumb) activeThumb.scrollIntoView({ inline: "center", behavior: "auto" });
  }

  /* =========================================================
     NAVIGATION & MODE SWITCHING
     ========================================================= */
  let currentDeviceType = window.ShimiPlatform?.getDeviceType?.() || "desktop";
  function isPhoneOnlyMode() {
    if (currentDeviceType === "phone" || currentDeviceType === "foldable-closed") return true;
    if (window.ShimiPlatform?.isAndroid?.() && Math.min(window.innerWidth, window.innerHeight) < 600) return true;
    return false;
  }

  function applyDeviceReadingConstraints() {
    const phoneOnly = isPhoneOnlyMode();
    if (els.modeFlipBtn) els.modeFlipBtn.hidden = phoneOnly;
    if (phoneOnly && state.mode === "flip") {
      setMode("scroll", true);
    }
  }

  window.onDeviceTypeChange = function (devType) {
    if (!devType) return;
    currentDeviceType = String(devType);
    applyDeviceReadingConstraints();
    if (state.book) refreshCurrentView();
  };

  function setMode(mode, force = false) {
    if (mode === "flip" && isPhoneOnlyMode()) mode = "scroll";
    if (mode === "webtoon" && (!state.book || !state.book.isComic)) mode = "scroll";
    if (!force && state.mode === mode) return;
    state.mode = mode;
    if (mode !== "webtoon") localStorage.setItem("reader_mode", mode);
    if (state.bookId) {
      const modeKey = state.activeBookFolder
        ? `reader_mode_s_${state.activeBookFolder}`
        : `reader_mode_b_${state.bookId}`;
      localStorage.setItem(modeKey, mode);
    }

    els.modeScrollBtn.classList.toggle("active", mode === "scroll");
    els.modeFlipBtn.classList.toggle("active", mode === "flip");
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.classList.toggle("active", mode === "webtoon");
    els.flipOptions.hidden = !(state.book && mode === "flip");

    if (!state.book) return;
    computeLayoutMetrics();
    if (mode === "scroll" || mode === "webtoon") renderScrollMode();
    else renderFlipMode();
  }

  function refreshCurrentView() {
    if (!state.book) return;
    computeLayoutMetrics();
    if (state.mode === "scroll" || state.mode === "webtoon") renderScrollMode();
    else renderFlipMode();
  }

  function goToPage(pageIndex) {
    if (!state.book) return;
    const clamped = Math.min(Math.max(0, pageIndex), state.book.totalPages - 1);
    state.currentPage = clamped;
    if (state.mode === "scroll" || state.mode === "webtoon") {
      jumpScrollTo(clamped, true);
      ensureScrollWindowRendered(clamped);
    } else {
      paintCurrentSpread();
    }
    updatePageIndicators();
  }

  function openDrawer(drawerEl) {
    closeAllDrawers();
    drawerEl.classList.add("open");
    els.drawerBackdrop.classList.add("open");
  }

  function closeAllDrawers() {
    els.tocDrawer.classList.remove("open");
    els.searchDrawer.classList.remove("open");
    els.notesDrawer.classList.remove("open");
    els.drawerBackdrop.classList.remove("open");
  }

  /* =========================================================
     TEXT SELECTION -> HIGHLIGHT / NOTE / COPY
     ========================================================= */
  document.addEventListener("mouseup", () => {
    if (!state.book) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel?.toString().trim();
      if (!text || text.length < 2) {
        els.selectionPopover.hidden = true;
        state.pendingSelection = null;
        return;
      }
      const node = sel.anchorNode?.parentElement;
      const pageEl = node?.closest("[data-page-index]");
      if (!pageEl) {
        els.selectionPopover.hidden = true;
        return;
      }
      const pageIndex = parseInt(pageEl.dataset.pageIndex, 10);
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      state.pendingSelection = { text, pageIndex };

      const pop = els.selectionPopover;
      pop.style.top = `${Math.max(60, rect.top - 46)}px`;
      pop.style.left = `${Math.min(window.innerWidth - 230, Math.max(10, rect.left))}px`;
      pop.hidden = false;
    }, 20);
  });

  async function saveHighlight(color, note = "") {
    if (!state.pendingSelection || !state.bookId) return;
    const ann = {
      id: `hl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      bookId: state.bookId,
      type: "highlight",
      pageIndex: state.pendingSelection.pageIndex,
      text: state.pendingSelection.text,
      color,
      note,
      createdAt: Date.now(),
    };
    await ReaderStorage.saveAnnotation(ann);
    state.annotations.push(ann);
    els.selectionPopover.hidden = true;
    window.getSelection()?.removeAllRanges();
    renderNotesList();
    refreshCurrentView();
  }

  document.querySelectorAll(".hl-dot").forEach((btn) => {
    btn.addEventListener("click", () => saveHighlight(btn.dataset.color));
  });

  els.addNoteBtn.addEventListener("click", async () => {
    const note = await uiPrompt(L("اكتب ملاحظتك على النص المحدد:", "Write a note for the selected text:"), "", L("إضافة ملاحظة", "Add Note"));
    if (note !== null && note.trim()) {
      saveHighlight("yellow", note.trim());
    }
  });

  els.copyTextBtn.addEventListener("click", () => {
    if (state.pendingSelection?.text) {
      navigator.clipboard?.writeText(state.pendingSelection.text);
    }
    els.selectionPopover.hidden = true;
  });

  /* =========================================================
     EVENT LISTENERS
     ========================================================= */
  els.libraryBtn.addEventListener("click", showLibrary);
  els.fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) openNewFile(file);
    e.target.value = "";
  });
  let isSyncingFolders = false;
  async function autoSyncWatchedFolders(showAlertIfNone = false) {
    if (isSyncingFolders || isDeletingLibraryItem) return;
    isSyncingFolders = true;
    const myGen = syncGeneration;
    try {
      const [allBooks, seriesMetaMap] = await Promise.all([
        ReaderStorage.getAllBooks(),
        ReaderStorage.getAllSeriesMeta(),
      ]);
      if (myGen !== syncGeneration) return;
      const watched = [];
      for (const [folderName, meta] of seriesMetaMap.entries()) {
        if (meta?.folderPath && !deletedFoldersSession.has(folderName)) {
          watched.push({ folderName, folderPath: meta.folderPath });
        }
      }
      if (!watched.length) return;

      const resp = window.ShimiPlatform
        ? await window.ShimiPlatform.scanFolders(watched)
        : await (async () => {
            const r = await fetch("/api/scan_folders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ folders: watched }),
            });
            return r.ok ? await r.json() : { ok: false, files: [] };
          })();
      if (myGen !== syncGeneration) return;
      const data = resp;
      if (!data || !data.ok || !Array.isArray(data.files) || myGen !== syncGeneration) return;

      const existingKeys = new Set(
        allBooks.map((b) => `${b.folder || ""}::${b.fileName}::${b.buffer?.byteLength ?? -1}`)
      );
      const existingIds = new Set(allBooks.map((b) => b.id));

      const newFiles = data.files.filter((f) => {
        if (deletedFoldersSession.has(f.folder)) return false;
        const meta = seriesMetaMap.get(f.folder);
        if (!meta?.folderPath) return false;
        if (Array.isArray(meta.ignoredFiles) && meta.ignoredFiles.includes(f.name)) return false;
        const id = `${f.folder}_${f.name}_${f.size}`;
        const key = `${f.folder}::${f.name}::${f.size}`;
        return !existingIds.has(id) && !existingKeys.has(key);
      });

      if (!newFiles.length) {
        if (showAlertIfNone) {
          uiAlert(L("المجلد محدّث بالفعل، لا توجد فصول جديدة.", "Folder is up to date; no new chapters found."));
        }
        return;
      }

      els.loadingOverlay.hidden = false;
      let addedCount = 0;

      for (let i = 0; i < newFiles.length; i++) {
        if (myGen !== syncGeneration) break;
        const f = newFiles[i];
        const folderName = f.folder || "سلسلة مستوردة";
        if (deletedFoldersSession.has(folderName)) continue;

        els.loadingText.textContent = L(
          `اكتشاف تلقائي (${i + 1} / ${newFiles.length}): ${f.name}`,
          `Auto-discovering (${i + 1} / ${newFiles.length}): ${f.name}`
        );
        try {
          const buffer = window.ShimiPlatform
            ? await window.ShimiPlatform.readLocalFileBuffer(f.token)
            : await (async () => {
                const fr = await fetch(`/api/local_file?token=${encodeURIComponent(f.token)}`);
                if (!fr.ok) throw new Error("read failed");
                return await fr.arrayBuffer();
              })();
          if (myGen !== syncGeneration || deletedFoldersSession.has(folderName)) break;

          // Re-verify the series wasn't deleted while we were reading the file
          const latestMetaMap = await ReaderStorage.getAllSeriesMeta();
          if (!latestMetaMap.get(folderName)?.folderPath) continue;

          const id = `${folderName}_${f.name}_${f.size}`;
          const siblings = allBooks.filter((b) => (b.folder || "") === folderName);
          const inheritedCats = siblings[0]?.categories || [];
          const hasCustomOrd = siblings.some((b) => typeof b.customOrder === "number");
          const maxOrd = hasCustomOrd
            ? Math.max(-1, ...siblings.map((b) => (typeof b.customOrder === "number" ? b.customOrder : -1)))
            : null;

          const book = await BookEngine.loadBuffer(buffer, f.name);
          const coverDataUrl = await book.getCoverDataUrl();

          if (myGen !== syncGeneration || deletedFoldersSession.has(folderName)) {
            book.cleanup();
            break;
          }

          const newRec = {
            id,
            fileName: f.name,
            title: book.title,
            type: book.type,
            folder: folderName,
            categories: inheritedCats.length ? inheritedCats : (book.comicGenres?.length ? book.comicGenres : []),
            author: book.author || siblings[0]?.author || "",
            year: book.year || siblings[0]?.year || "",
            publisher: book.publisher || siblings[0]?.publisher || "",
            synopsis: book.synopsis || "",
            buffer,
            coverDataUrl,
            totalPages: book.totalPages,
            lastPage: 0,
            lastOpened: Date.now(),
            customOrder: maxOrd !== null ? maxOrd + 1 + addedCount : undefined,
          };
          await ReaderStorage.saveBook(newRec);
          allBooks.push(newRec);
          book.cleanup();
          addedCount++;
        } catch (err) {
          console.warn("Auto-sync skipped file:", f.name, err);
        }
      }

      els.loadingOverlay.hidden = true;
      if (addedCount > 0 && myGen === syncGeneration) {
        if (!els.libraryScreen.hidden) {
          await renderBookshelf();
        }
        // Also refresh nextVolumeRecord if user is currently reading a book in an updated series
        if (state.book && state.bookId && state.activeBookFolder) {
          const updatedAll = await ReaderStorage.getAllBooks();
          const siblings = updatedAll
            .filter((x) => (x.folder || "") === state.activeBookFolder)
            .sort(compareSiblingsByOrder);
          const idx = siblings.findIndex((x) => x.id === state.bookId);
          state.prevVolumeRecord = idx > 0 ? siblings[idx - 1] : null;
          state.nextVolumeRecord = idx !== -1 && idx + 1 < siblings.length ? siblings[idx + 1] : null;
          updatePageIndicators();
        }
      }
    } catch {
      // Ignore background sync errors when offline or in browser-only mode
    } finally {
      isSyncingFolders = false;
    }
  }

  els.addSeriesBtn.addEventListener("click", async () => {
    try {
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.pickFolder()
        : await (await fetch("/api/pick_folder", { method: "POST" })).json();
      if (data.cancelled) return;
      if (!data.ok || !data.files?.length) {
        uiAlert("لم يتم العثور على ملفات PDF أو EPUB أو CBR/CBZ داخل السلسلة المحددة.");
        return;
      }

      els.loadingOverlay.hidden = false;
      const seriesMetaMap = await ReaderStorage.getAllSeriesMeta();
      const discoveredFolders = new Map();

      for (let i = 0; i < data.files.length; i++) {
        const f = data.files[i];
        els.loadingText.textContent = L(
          `جاري استيراد (${i + 1} / ${data.files.length}): ${f.name}`,
          `Importing (${i + 1} / ${data.files.length}): ${f.name}`
        );
        try {
          const buffer = window.ShimiPlatform
            ? await window.ShimiPlatform.readLocalFileBuffer(f.token)
            : await (await fetch(`/api/local_file?token=${encodeURIComponent(f.token)}`)).arrayBuffer();
          const folderName = f.folder || "سلسلة مستوردة";
          if (f.folderPath && !discoveredFolders.has(folderName)) {
            discoveredFolders.set(folderName, f.folderPath);
          }
          const id = `${folderName}_${f.name}_${f.size}`;
          const existing = await ReaderStorage.getBook(id);
          const book = await BookEngine.loadBuffer(buffer, f.name);
          const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

          await ReaderStorage.saveBook({
            id,
            fileName: f.name,
            title: existing?.title || book.title,
            type: book.type,
            folder: folderName,
            categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
            author: existing?.author || book.author || "",
            year: existing?.year || book.year || "",
            publisher: existing?.publisher || book.publisher || "",
            synopsis: existing?.synopsis || book.synopsis || "",
            buffer,
            coverDataUrl,
            totalPages: book.totalPages,
            lastPage: existing?.lastPage || 0,
            lastOpened: existing?.lastOpened || Date.now(),
            customOrder: existing?.customOrder,
          });
          book.cleanup();
        } catch (err) {
          console.warn("Skipped file:", f.name, err);
        }
      }

      for (const [fName, fPath] of discoveredFolders.entries()) {
        deletedFoldersSession.delete(fName);
        const prevMeta = seriesMetaMap.get(fName) || {};
        await ReaderStorage.saveSeriesMeta({
          ...prevMeta,
          folderName: fName,
          folderPath: fPath,
          ignoredFiles: [],
        });
      }

      els.loadingOverlay.hidden = true;
      state.activeFolder = "ALL";
      await renderBookshelf();
    } catch {
      // Fallback to browser picker if server endpoint unavailable
      els.folderInput.click();
    }
  });

  els.folderInput.addEventListener("change", (e) => {
    if (e.target.files?.length) importFolderFiles(e.target.files);
    e.target.value = "";
  });
  els.librarySearchScope.addEventListener("change", () => {
    state.librarySearchScope = els.librarySearchScope.value;
    renderBookshelf();
  });
  els.librarySearchInput.addEventListener("input", () => {
    state.libraryQuery = els.librarySearchInput.value;
    renderBookshelf();
  });
  els.sortBySelect.addEventListener("change", () => {
    state.sortBy = els.sortBySelect.value;
    localStorage.setItem("reader_sortBy", state.sortBy);
    renderBookshelf();
  });
  els.sortOrderBtn.addEventListener("click", () => {
    state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
    localStorage.setItem("reader_sortOrder", state.sortOrder);
    renderBookshelf();
  });

  // Category Modal Events
  els.catSearchInput.addEventListener("input", renderCategoryModalChips);
  els.addCustomCatBtn.addEventListener("click", () => {
    const val = els.catSearchInput.value.trim();
    if (!val) return;
    if (!state.customGenres.includes(val) && !REGULAR_GENRES.includes(val) && !LIGHT_NOVEL_GENRES.includes(val)) {
      state.customGenres.push(val);
      localStorage.setItem("reader_customGenres", JSON.stringify(state.customGenres));
    }
    state.editingCategories.add(val);
    els.catSearchInput.value = "";
    renderCategoryModalChips();
  });
  els.closeCatModalBtn.addEventListener("click", () => { els.categoryModal.hidden = true; });
  els.cancelCatBtn.addEventListener("click", () => { els.categoryModal.hidden = true; });
  async function translateWebText(text, targetLang = "ar") {
    if (window.ShimiPlatform) return await window.ShimiPlatform.translateText(text, targetLang);
    const resp = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text.slice(0, 3800), tl: targetLang }),
    });
    return await resp.json();
  }

  els.fetchGenresBtn.addEventListener("click", async () => {
    const q = state.editingQueryName;
    if (!q) return;
    els.fetchGenresBtn.disabled = true;
    els.fetchStatusLabel.textContent = L("جاري البحث على الإنترنت...", "Searching online...");
    try {
      const btype = els.fetchTypeSelect.value;
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.fetchGenres(q, btype)
        : await (await fetch(`/api/fetch_genres?q=${encodeURIComponent(q)}&type=${encodeURIComponent(btype)}`)).json();
      if (!data.ok) {
        els.fetchStatusLabel.textContent = L("لم يتم العثور على تصنيفات مطابقة.", "No matching info found.");
      } else {
        const mapped = mapRawGenresToApp(data.rawGenres, data.kind);
        for (const g of mapped) state.editingCategories.add(g);
        if (data.author && !els.seriesAuthorInput.value.trim()) els.seriesAuthorInput.value = data.author;
        if (data.year && !els.seriesYearInput.value.trim()) els.seriesYearInput.value = data.year;
        if (data.publisher && !els.seriesPublisherInput.value.trim()) els.seriesPublisherInput.value = data.publisher;
        if (data.synopsis && !els.seriesCustomFields.hidden && !els.seriesSynopsisInput.value.trim()) {
          if (state.editingIsArabic) {
            els.fetchStatusLabel.textContent = L("جاري ترجمة النبذة للعربية...", "Translating synopsis...");
            const tr = await translateWebText(data.synopsis, "ar");
            els.seriesSynopsisInput.value = tr.ok && tr.translated ? tr.translated : data.synopsis;
          } else {
            els.seriesSynopsisInput.value = data.synopsis;
          }
        }
        renderCategoryModalChips();
        els.fetchStatusLabel.textContent = L(
          `✓ تم جلب ${mapped.length} تصنيف من ${data.source} (${data.matchedTitle})`,
          `✓ Fetched ${mapped.length} genres from ${data.source} (${data.matchedTitle})`
        );
      }
    } catch {
      els.fetchStatusLabel.textContent = L("تعذر الاتصال بالإنترنت.", "Could not connect to the internet.");
    } finally {
      els.fetchGenresBtn.disabled = false;
    }
  });

  els.seriesCoverInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.editingSeriesCover = reader.result;
      els.clearSeriesCoverBtn.hidden = false;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
  els.clearSeriesCoverBtn.addEventListener("click", () => {
    state.editingSeriesCover = null;
    els.clearSeriesCoverBtn.hidden = true;
  });

  els.saveCatBtn.addEventListener("click", async () => {
    const cats = Array.from(state.editingCategories);
    const newTitle = els.editTitleInput.value.trim();
    const author = els.seriesAuthorInput.value.trim();
    const year = els.seriesYearInput.value.trim();
    const publisher = els.seriesPublisherInput.value.trim();
    const synopsis = els.seriesSynopsisInput.value.trim();

    if (state.editingCatFolderBooks.length) {
      const oldFolder = state.editingCatFolderName;
      const finalFolder = newTitle || oldFolder;
      await Promise.all(
        state.editingCatFolderBooks.map(async (id) => {
          const patch = { categories: cats, folder: finalFolder };
          if (year) {
            const rec = await ReaderStorage.getBook(id);
            if (rec && !rec.year) patch.year = year;
          }
          return ReaderStorage.updateBookMeta(id, patch);
        })
      );
      if (oldFolder) {
        const metaMap = await ReaderStorage.getAllSeriesMeta();
        const prevMeta = metaMap.get(oldFolder) || {};
        if (finalFolder !== oldFolder) {
          await ReaderStorage.deleteSeriesMeta(oldFolder);
          if (state.activeFolder === oldFolder) state.activeFolder = finalFolder;
        }
        await ReaderStorage.saveSeriesMeta({
          ...prevMeta,
          folderName: finalFolder,
          coverDataUrl: state.editingSeriesCover || null,
          author,
          year,
          publisher,
          synopsis,
        });
      }
      state.editingCatFolderBooks = [];
      state.editingCatFolderName = "";
    } else if (state.editingCatBookId) {
      const bookId = state.editingCatBookId;
      const patch = {
        categories: cats,
        folder: els.bookSeriesSelect.value || "كتب فردية",
        author,
        year,
        publisher,
        synopsis,
      };
      if (newTitle) patch.title = newTitle;
      await ReaderStorage.updateBookMeta(bookId, patch);
      if (!els.bookDetailsModal.hidden && state.previewBookRecord?.id === bookId) {
        const updated = await ReaderStorage.getBook(bookId);
        if (updated) openBookDetails(updated);
      }
      state.editingCatBookId = "";
    }
    els.categoryModal.hidden = true;
    renderBookshelf();
  });

  els.deleteItemModalBtn.addEventListener("click", async () => {
    if (state.editingCatFolderBooks.length && state.editingCatFolderName) {
      const allBooks = await ReaderStorage.getAllBooks();
      const folderBooks = allBooks.filter((b) => (b.folder || "كتب فردية") === state.editingCatFolderName);
      els.categoryModal.hidden = true;
      await deleteSeries(state.editingCatFolderName, folderBooks);
    } else if (state.editingCatBookId) {
      const rec = await ReaderStorage.getBook(state.editingCatBookId);
      els.categoryModal.hidden = true;
      els.bookDetailsModal.hidden = true;
      if (rec) await deleteSingleBook(rec.id, rec.title);
    }
  });

  els.addToSeriesInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []).filter((f) => /\.(pdf|epub|cbr|cbz)$/i.test(f.name));
    const targetFolder = state.addingToSeriesName;
    e.target.value = "";
    if (!files.length || !targetFolder) return;

    els.loadingOverlay.hidden = false;
    const allBooks = await ReaderStorage.getAllBooks();
    const existingInSeries = allBooks.filter((b) => (b.folder || "") === targetFolder);
    const inheritedCats = existingInSeries[0]?.categories || [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      els.loadingText.textContent = `جاري إضافة (${i + 1} / ${files.length}) إلى ${targetFolder}...`;
      try {
        const buffer = await file.arrayBuffer();
        const id = `${targetFolder}_${file.name}_${file.size}`;
        const existing = await ReaderStorage.getBook(id);
        const book = await BookEngine.loadBuffer(buffer, file.name);
        const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());
        await ReaderStorage.saveBook({
          id,
          fileName: file.name,
          title: book.title,
          type: book.type,
          folder: targetFolder,
          categories: existing?.categories?.length ? existing.categories : (inheritedCats.length ? inheritedCats : (book.comicGenres?.length ? book.comicGenres : [])),
          author: existing?.author || book.author || "",
          year: existing?.year || book.year || "",
          publisher: existing?.publisher || book.publisher || "",
          synopsis: existing?.synopsis || book.synopsis || "",
          buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: existing?.lastPage || 0,
          lastOpened: existing?.lastOpened || Date.now(),
        });
        book.cleanup();
      } catch (err) {
        console.warn("Skipped:", file.name, err);
      }
    }
    els.loadingOverlay.hidden = true;
    renderBookshelf();
  });

  els.dailyGoalInput.addEventListener("change", () => {
    const val = Math.max(1, parseInt(els.dailyGoalInput.value, 10) || 25);
    state.dailyGoal = val;
    localStorage.setItem("reader_dailyGoal", String(val));
    renderStatsModal();
  });

  // Intro Welcome Modal (Amo Bibo)
  function openExternalUrl(url) {
    if (window.ShimiPlatform) {
      window.ShimiPlatform.openExternalUrl(url);
      return;
    }
    fetch("/api/open_url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    }).catch(() => window.open(url, "_blank", "noopener"));
  }
  const toggleUiLang = () => {
    const next = ReaderI18n.lang === "ar" ? "en" : "ar";
    ReaderI18n.apply(next);
    updateSortUI();
    renderBookshelf();
  };
  els.langToggleBtn.addEventListener("click", toggleUiLang);
  els.introLangBtn.addEventListener("click", toggleUiLang);

  els.introTiktokBtn.addEventListener("click", () => openExternalUrl(els.introTiktokBtn.dataset.url));
  els.introKofiBtn.addEventListener("click", () => openExternalUrl(els.introKofiBtn.dataset.url));
  els.closeIntroBtn.addEventListener("click", () => { els.introModal.hidden = true; });

  // Book Converter (PDF <-> EPUB)
  let convSource = null; // { buffer, fileName, type }
  let lastConvertedResult = null;

  async function saveConvertedBlobNative(blob, outName) {
    try {
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.saveFile(outName, blob)
        : await (await fetch(`/api/save_file?name=${encodeURIComponent(outName)}`, {
            method: "POST",
            headers: { "Content-Type": "application/octet-stream" },
            body: blob,
          })).json();
      if (data.ok) return { ok: true, path: data.path };
      if (data.cancelled) return { ok: false, cancelled: true };
    } catch {
      // Fallback to browser download
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    URL.revokeObjectURL(a.href);
    return { ok: true, path: outName };
  }

  function updateConvSourceUI() {
    els.saveConvAsBtn.hidden = true;
    lastConvertedResult = null;
    if (!convSource) {
      els.convPdfModeRow.hidden = true;
      els.convComicTargetRow.hidden = true;
      els.startConvertBtn.disabled = true;
      els.convStatusText.textContent = "";
      return;
    }
    const isPdf = convSource.type === "pdf";
    const isComic = convSource.type === "cbr" || convSource.type === "cbz";
    els.convPdfModeRow.hidden = !isPdf;
    els.convComicTargetRow.hidden = !isComic;
    els.startConvertBtn.disabled = false;
    if (isPdf) {
      els.convStatusText.textContent = L(`جاهز للتحويل: PDF ← EPUB (${convSource.fileName})`, `Ready: PDF → EPUB (${convSource.fileName})`);
    } else if (isComic) {
      const target = els.convComicTargetSelect.value.toUpperCase();
      els.convStatusText.textContent = L(
        `جاهز للتحويل: ${convSource.type.toUpperCase()} ← ${target} (${convSource.fileName})`,
        `Ready: ${convSource.type.toUpperCase()} → ${target} (${convSource.fileName})`
      );
    } else {
      els.convStatusText.textContent = L(`جاهز للتحويل: EPUB ← PDF (${convSource.fileName})`, `Ready: EPUB → PDF (${convSource.fileName})`);
    }
  }

  els.openConverterBtn.addEventListener("click", async () => {
    convSource = null;
    els.convFileInput.value = "";
    els.convProgressBar.hidden = true;
    els.convProgressFill.style.width = "0%";
    els.convLibrarySelect.innerHTML = `<option value="">${L("-- اختر كتاباً --", "-- Select a book --")}</option>`;
    const books = await ReaderStorage.getAllBooks();
    for (const b of books) {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = `[${b.type.toUpperCase()}] ${b.title}`;
      els.convLibrarySelect.appendChild(opt);
    }
    updateConvSourceUI();
    els.converterModal.hidden = false;
  });

  els.closeConvBtn.addEventListener("click", () => { els.converterModal.hidden = true; });
  els.cancelConvBtn.addEventListener("click", () => { els.converterModal.hidden = true; });

  els.convFileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    els.convLibrarySelect.value = "";
    const low = file.name.toLowerCase();
    const ftype = low.endsWith(".pdf") ? "pdf" : low.endsWith(".cbr") ? "cbr" : low.endsWith(".cbz") ? "cbz" : "epub";
    convSource = { buffer: await file.arrayBuffer(), fileName: file.name, type: ftype };
    updateConvSourceUI();
  });

  els.convComicTargetSelect.addEventListener("change", () => updateConvSourceUI());

  els.exportPageBtn.addEventListener("click", async () => {
    if (!state.book?.exportPageBlob) return;
    els.exportPageBtn.disabled = true;
    try {
      const exported = await state.book.exportPageBlob(state.currentPage);
      if (!exported?.blob) {
        alert(L("تعذر تصدير الصفحة الحالية.", "Failed to export current page."));
        return;
      }
      const safeTitle = (state.book.title || "page").replace(/[\x5c/:*?<>|\x22]+/g, "_").slice(0, 60);
      const outName = `${safeTitle}_p${state.currentPage + 1}.${exported.ext || "png"}`;
      await saveConvertedBlobNative(exported.blob, outName);
    } catch (err) {
      console.error(err);
      alert(L("حدث خطأ أثناء حفظ الصفحة.", "Error while saving page image."));
    } finally {
      els.exportPageBtn.disabled = false;
    }
  });

  els.convLibrarySelect.addEventListener("change", async () => {
    const id = els.convLibrarySelect.value;
    if (!id) {
      convSource = null;
      updateConvSourceUI();
      return;
    }
    els.convFileInput.value = "";
    const rec = await ReaderStorage.getBook(id);
    if (rec) {
      convSource = { buffer: rec.buffer, fileName: rec.fileName, type: rec.type };
      updateConvSourceUI();
    }
  });

  els.startConvertBtn.addEventListener("click", async () => {
    if (!convSource) return;
    els.startConvertBtn.disabled = true;
    els.convProgressBar.hidden = false;
    els.convProgressFill.style.width = "0%";

    const onProg = (done, total) => {
      const pct = Math.round((done / Math.max(1, total)) * 100);
      els.convProgressFill.style.width = `${pct}%`;
      els.convStatusText.textContent = L(
        `جاري التحويل... صفحة ${done} من ${total} (${pct}%)`,
        `Converting... page ${done} of ${total} (${pct}%)`
      );
    };

    try {
      let res;
      if (convSource.type === "pdf") {
        res = await BookConverter.pdfToEpub(convSource.buffer, convSource.fileName, onProg, els.convPdfModeSelect.value);
      } else if (convSource.type === "cbr" || convSource.type === "cbz") {
        const target = els.convComicTargetSelect.value;
        res = target === "cbz"
          ? await BookConverter.comicToCbz(convSource.buffer, convSource.fileName, onProg)
          : await BookConverter.comicToPdf(convSource.buffer, convSource.fileName, onProg);
      } else {
        res = await BookConverter.epubToPdf(convSource.buffer, convSource.fileName, onProg);
      }

      lastConvertedResult = res;
      els.saveConvAsBtn.hidden = false;

      if (els.convAddToLib.checked) {
        const book = await BookEngine.loadBuffer(res.buffer, res.outName);
        const coverDataUrl = await book.getCoverDataUrl();
        const id = `conv_${res.outName}_${res.buffer.byteLength}`;
        await ReaderStorage.saveBook({
          id,
          fileName: res.outName,
          title: book.title,
          type: book.type,
          folder: "كتب فردية",
          author: book.author || "",
          year: book.year || "",
          publisher: book.publisher || "",
          synopsis: book.synopsis || "",
          buffer: res.buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: 0,
          lastOpened: Date.now(),
        });
        book.cleanup();
        renderBookshelf();
      }

      els.convStatusText.textContent = L("اختر مكان حفظ الملف...", "Choose where to save the file...");
      const saveRes = await saveConvertedBlobNative(res.blob, res.outName);
      if (saveRes.ok) {
        els.convStatusText.textContent = L(
          `✓ تم التحويل والحفظ بنجاح: ${saveRes.path}`,
          `✓ Converted and saved: ${saveRes.path}`
        );
      } else {
        els.convStatusText.textContent = L(
          `✓ تم التحويل (يمكنك الحفظ بالضغط على زر الحفظ بالأسفل)`,
          `✓ Converted (click Save As below to save to disk)`
        );
      }
    } catch (err) {
      console.error(err);
      els.convStatusText.textContent = L("حدث خطأ أثناء التحويل.", "Conversion failed.");
    } finally {
      els.startConvertBtn.disabled = false;
    }
  });

  els.saveConvAsBtn.addEventListener("click", async () => {
    if (!lastConvertedResult) return;
    const saveRes = await saveConvertedBlobNative(lastConvertedResult.blob, lastConvertedResult.outName);
    if (saveRes.ok) {
      els.convStatusText.textContent = L(
        `✓ تم الحفظ بنجاح: ${saveRes.path}`,
        `✓ Saved to: ${saveRes.path}`
      );
    }
  });

  els.closeBdModalBtn.addEventListener("click", () => { els.bookDetailsModal.hidden = true; });
  els.startReadingBtn.addEventListener("click", () => {
    const rec = state.previewBookRecord;
    els.bookDetailsModal.hidden = true;
    if (rec) openStoredBook(rec.id);
  });
  els.editBdMetaBtn.addEventListener("click", () => {
    if (state.previewBookRecord) openCategoryModal(state.previewBookRecord);
  });
  els.deleteBdBookBtn.addEventListener("click", async () => {
    const rec = state.previewBookRecord;
    if (!rec) return;
    els.bookDetailsModal.hidden = true;
    await deleteSingleBook(rec.id, rec.title);
  });

  // Eye-care, Focus Mode, Next Volume, Translation, Backup/Restore
  els.eyeCareBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.eyeCarePanel.hidden = !els.eyeCarePanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.eyeCarePanel.hidden && !els.eyeCarePanel.contains(e.target) && e.target !== els.eyeCareBtn) {
      els.eyeCarePanel.hidden = true;
    }
  });
  els.brightnessSlider.addEventListener("input", () => {
    state.brightness = parseInt(els.brightnessSlider.value, 10);
    localStorage.setItem("reader_brightness", String(state.brightness));
    applyEyeCare();
  });
  els.blueLightSlider.addEventListener("input", () => {
    state.blueLight = parseInt(els.blueLightSlider.value, 10);
    localStorage.setItem("reader_blueLight", String(state.blueLight));
    applyEyeCare();
  });
  els.contrastSlider.addEventListener("input", () => {
    state.contrast = parseInt(els.contrastSlider.value, 10);
    localStorage.setItem("reader_contrast", String(state.contrast));
    applyEyeCare();
  });
  els.saturationSlider.addEventListener("input", () => {
    state.saturation = parseInt(els.saturationSlider.value, 10);
    localStorage.setItem("reader_saturation", String(state.saturation));
    applyEyeCare();
  });
  els.nightDimToggle.addEventListener("change", () => {
    state.nightDim = els.nightDimToggle.checked;
    localStorage.setItem("reader_nightDim", String(state.nightDim));
    applyEyeCare();
  });
  els.resetFiltersBtn.addEventListener("click", () => {
    state.brightness = 100;
    state.blueLight = 0;
    state.contrast = 100;
    state.saturation = 100;
    state.nightDim = false;
    localStorage.setItem("reader_brightness", "100");
    localStorage.setItem("reader_blueLight", "0");
    localStorage.setItem("reader_contrast", "100");
    localStorage.setItem("reader_saturation", "100");
    localStorage.setItem("reader_nightDim", "false");
    applyEyeCare();
  });

  els.focusModeBtn.addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    document.body.classList.toggle("focus-mode", state.focusMode);
    document.body.classList.remove("focus-reveal");
    els.focusModeBtn.classList.toggle("active-toggle", state.focusMode);
    window.ShimiPlatform?.setImmersiveMode(state.focusMode);
  });
  window.addEventListener("mousemove", (e) => {
    if (!state.focusMode) return;
    const nearEdge = e.clientY < 64 || e.clientY > window.innerHeight - 54;
    document.body.classList.toggle("focus-reveal", nearEdge);
  });
  // Allow tapping center of screen to reveal/hide bars in Focus Mode on mobile/tablet
  els.readerMain.addEventListener("click", (e) => {
    if (!state.focusMode || !state.book) return;
    const rect = els.readerMain.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
    if (relX > 0.28 && relX < 0.72) {
      document.body.classList.toggle("focus-reveal");
    }
  });

  els.nextVolBtn.addEventListener("click", () => {
    if (state.nextVolumeRecord) openStoredBook(state.nextVolumeRecord.id);
  });

  els.translateBtn.addEventListener("click", async () => {
    const text = state.pendingSelection?.text;
    if (!text) return;
    els.selectionPopover.hidden = true;
    els.translateToastBody.textContent = "جاري الترجمة...";
    els.translateToast.hidden = false;
    try {
      const data = await translateWebText(text, "ar");
      els.translateToastBody.textContent = data.ok && data.translated
        ? data.translated
        : (data.error || "تعذرت الترجمة (تأكد من الاتصال بالإنترنت).");
    } catch {
      els.translateToastBody.textContent = "تعذرت الترجمة (تأكد من الاتصال بالإنترنت).";
    }
  });
  els.closeTranslateBtn.addEventListener("click", () => {
    els.translateToast.hidden = true;
  });

  els.backupBtn.addEventListener("click", async () => {
    const [books, annotations, seriesMetaMap] = await Promise.all([
      ReaderStorage.getAllBooks(),
      ReaderStorage.getAllAnnotations(),
      ReaderStorage.getAllSeriesMeta(),
    ]);
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      booksMeta: books.map((b) => ({
        id: b.id,
        title: b.title,
        customOrder: b.customOrder,
        categories: b.categories || [],
        lastPage: b.lastPage || 0,
        status: b.status || "",
        lastOpened: b.lastOpened || 0,
      })),
      seriesMeta: Array.from(seriesMetaMap.values()),
      annotations,
      customGenres: state.customGenres,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const outName = `BookReader_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    if (window.ShimiPlatform?.isAndroid?.()) {
      await saveConvertedBlobNative(blob, outName);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  function toggleKeepBlanks(forceKeep = null) {
    if (!state.book || !state.bookId) return;
    state.keepBlanks = forceKeep !== null ? forceKeep : !state.keepBlanks;
    localStorage.setItem(`reader_keepBlanks_${state.bookId}`, String(state.keepBlanks));
    state.book.setHideBlanks(!state.keepBlanks);
    els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
    els.blankPagesToast.hidden = true;
    buildToc();
    refreshCurrentView();
    updatePageIndicators();
  }

  els.blankPagesBtn.addEventListener("click", () => toggleKeepBlanks());
  els.coverOffsetBtn.addEventListener("click", () => {
    if (!state.book) return;
    state.coverOffset = !state.coverOffset;
    if (state.bookId) localStorage.setItem(`reader_coverOffset_${state.bookId}`, String(state.coverOffset));
    els.coverOffsetBtn.classList.toggle("active-toggle", state.coverOffset);
    refreshCurrentView();
  });
  els.restoreBlanksBtn.addEventListener("click", () => toggleKeepBlanks(true));
  els.closeBlankToastBtn.addEventListener("click", () => { els.blankPagesToast.hidden = true; });

  function updateZoomLabel() {
    if (!state.book) return;
    if (state.book.type === "epub") {
      els.zoomLabel.textContent = `${Math.round((state.fontSize / 19) * 100)}%`;
    } else {
      els.zoomLabel.textContent = `${state.pdfZoom}%`;
    }
  }

  function applyBookFrameTransform() {
    if (state.mode !== "flip" || state.pdfZoom <= 100) {
      state.panX = 0;
      state.panY = 0;
      els.bookFrame.style.transform = state.pdfZoom !== 100 ? `scale(${state.pdfZoom / 100})` : "";
      els.bookFrame.classList.remove("zoom-pannable", "is-panning");
      return;
    }
    els.bookFrame.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.pdfZoom / 100})`;
    els.bookFrame.classList.add("zoom-pannable");
  }

  let panDrag = null;
  els.bookFrame.addEventListener("pointerdown", (e) => {
    if (state.mode !== "flip" || state.pdfZoom <= 100 || e.button !== 0) return;
    panDrag = { startX: e.clientX, startY: e.clientY, origX: state.panX, origY: state.panY };
    els.bookFrame.classList.add("is-panning");
    e.stopImmediatePropagation();
  }, true);
  window.addEventListener("pointermove", (e) => {
    if (!panDrag) return;
    state.panX = panDrag.origX + (e.clientX - panDrag.startX);
    state.panY = panDrag.origY + (e.clientY - panDrag.startY);
    applyBookFrameTransform();
  });
  window.addEventListener("pointerup", () => {
    if (!panDrag) return;
    panDrag = null;
    els.bookFrame.classList.remove("is-panning");
  });

  function adjustBookZoom(delta) {
    if (!state.book) return;
    if (state.book.type === "epub") {
      state.fontSize = Math.min(36, Math.max(12, state.fontSize + delta * 2));
      localStorage.setItem("reader_fontSize", String(state.fontSize));
      syncTypoUI();
    } else {
      state.pdfZoom = Math.min(250, Math.max(70, state.pdfZoom + delta * 15));
      if (state.mode === "flip") {
        applyBookFrameTransform();
        updateZoomLabel();
        return;
      }
    }
    updateZoomLabel();
    refreshCurrentView();
  }

  els.zoomInBtn.addEventListener("click", () => adjustBookZoom(1));
  els.zoomOutBtn.addEventListener("click", () => adjustBookZoom(-1));
  els.zoomLabel.addEventListener("click", () => {
    if (!state.book) return;
    if (state.book.type === "epub") {
      state.fontSize = 19;
      localStorage.setItem("reader_fontSize", "19");
      syncTypoUI();
    } else {
      state.pdfZoom = 100;
      state.panX = 0;
      state.panY = 0;
      applyBookFrameTransform();
    }
    updateZoomLabel();
    refreshCurrentView();
  });

  // Real-time Magnifying Glass Lens (works on both PDF canvas & EPUB DOM)
  let magCachedSource = null;
  let magCloneNode = null;

  function setMagnifier(on) {
    state.magnifierOn = on;
    document.body.classList.toggle("magnifier-active", on);
    els.magnifierBtn.classList.toggle("active-toggle", on);
    if (!on) {
      els.magnifierLens.hidden = true;
      magCachedSource = null;
      magCloneNode = null;
    }
  }

  els.magnifierBtn.addEventListener("click", () => setMagnifier(!state.magnifierOn));

  els.readerMain.addEventListener("mousemove", (e) => {
    if (!state.magnifierOn || !state.book) return;
    const lens = els.magnifierLens;
    const lensW = 300;
    const lensH = 160;
    const zoom = state.magnifierZoom;

    const target = document.elementFromPoint(e.clientX, e.clientY);
    const pdfWrap = target?.closest(".pdf-page-wrapper");
    const epubBox = target?.closest(".epub-page-box");
    const comicBox = target?.closest(".comic-page-box");

    if (!pdfWrap && !epubBox && !comicBox) {
      lens.hidden = true;
      return;
    }

    // Position lens nicely above or near cursor
    const left = Math.min(window.innerWidth - lensW - 10, Math.max(10, e.clientX - lensW / 2));
    const top = e.clientY > lensH + 34 ? e.clientY - lensH - 22 : e.clientY + 24;
    lens.style.left = `${left}px`;
    lens.style.top = `${top}px`;
    lens.hidden = false;

    if (comicBox) {
      const srcImg = comicBox.querySelector(".comic-page-img");
      if (!srcImg || !srcImg.naturalWidth) return;
      const rect = srcImg.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        lens.hidden = true;
        return;
      }
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      let outCanvas = lens.querySelector("canvas");
      if (!outCanvas) {
        lens.innerHTML = "";
        outCanvas = document.createElement("canvas");
        outCanvas.width = lensW * 2;
        outCanvas.height = lensH * 2;
        lens.appendChild(outCanvas);
        magCachedSource = null;
      }
      const ctx = outCanvas.getContext("2d");
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

      const srcW = (lensW / zoom) * (srcImg.naturalWidth / rect.width);
      const srcH = (lensH / zoom) * (srcImg.naturalHeight / rect.height);
      const sx = relX * srcImg.naturalWidth - srcW / 2;
      const sy = relY * srcImg.naturalHeight - srcH / 2;
      ctx.drawImage(srcImg, sx, sy, srcW, srcH, 0, 0, outCanvas.width, outCanvas.height);
    } else if (pdfWrap) {
      const srcCanvas = pdfWrap.querySelector("canvas");
      if (!srcCanvas) return;
      const rect = srcCanvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      let outCanvas = lens.querySelector("canvas");
      if (!outCanvas) {
        lens.innerHTML = "";
        outCanvas = document.createElement("canvas");
        outCanvas.width = lensW * 2;
        outCanvas.height = lensH * 2;
        lens.appendChild(outCanvas);
        magCachedSource = null;
      }
      outCanvas.style.filter = srcCanvas.style.filter || "";
      const ctx = outCanvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

      const srcW = (lensW / zoom) * (srcCanvas.width / rect.width);
      const srcH = (lensH / zoom) * (srcCanvas.height / rect.height);
      const sx = relX * srcCanvas.width - srcW / 2;
      const sy = relY * srcCanvas.height - srcH / 2;
      ctx.drawImage(srcCanvas, sx, sy, srcW, srcH, 0, 0, outCanvas.width, outCanvas.height);
    } else if (epubBox) {
      const rect = epubBox.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      if (magCachedSource !== epubBox) {
        magCachedSource = epubBox;
        lens.innerHTML = "";
        const clone = epubBox.cloneNode(true);
        clone.style.position = "absolute";
        clone.style.left = "0";
        clone.style.top = "0";
        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
        clone.style.transformOrigin = "0 0";
        lens.appendChild(clone);
        magCloneNode = clone;
      }
      if (magCloneNode) {
        const tx = lensW / 2 - relX * zoom;
        const ty = lensH / 2 - relY * zoom;
        magCloneNode.style.transform = `translate(${tx}px, ${ty}px) scale(${zoom})`;
      }
    }
  });

  els.readerMain.addEventListener("mouseleave", () => {
    if (state.magnifierOn) els.magnifierLens.hidden = true;
  });

  // PDF Auto-Crop, TTS, Stats, Shortcuts
  els.pdfCropBtn.addEventListener("click", () => {
    state.autoCrop = !state.autoCrop;
    localStorage.setItem("reader_autoCrop", String(state.autoCrop));
    els.pdfCropBtn.classList.toggle("active-toggle", state.autoCrop);
    refreshCurrentView();
  });

  els.ttsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.ttsPanel.hidden = !els.ttsPanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.ttsPanel.hidden && !els.ttsPanel.contains(e.target) && e.target !== els.ttsBtn) {
      els.ttsPanel.hidden = true;
    }
  });
  els.ttsPlayBtn.addEventListener("click", () => {
    if (state.ttsPlaying) stopTts();
    else speakCurrentPage();
  });
  els.ttsStopBtn.addEventListener("click", stopTts);
  els.ttsRateSlider.value = String(state.ttsRate);
  els.ttsRateVal.textContent = state.ttsRate.toFixed(1);
  els.ttsRateSlider.addEventListener("input", () => {
    state.ttsRate = parseFloat(els.ttsRateSlider.value);
    els.ttsRateVal.textContent = state.ttsRate.toFixed(1);
    localStorage.setItem("reader_ttsRate", String(state.ttsRate));
    if (state.ttsPlaying) speakCurrentPage();
  });

  els.statsBtn.addEventListener("click", async () => {
    await renderStatsModal();
    els.statsModal.hidden = false;
  });
  els.closeStatsBtn.addEventListener("click", () => { els.statsModal.hidden = true; });

  els.shortcutsBtn.addEventListener("click", () => { els.shortcutsModal.hidden = false; });
  els.closeShortcutsBtn.addEventListener("click", () => { els.shortcutsModal.hidden = true; });

  els.restoreInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      for (const bm of data.booksMeta || []) {
        const patch = {
          categories: bm.categories || [],
          lastPage: bm.lastPage || 0,
          status: bm.status || "",
          lastOpened: bm.lastOpened || Date.now(),
        };
        if (bm.title) patch.title = bm.title;
        if (typeof bm.customOrder === "number") patch.customOrder = bm.customOrder;
        await ReaderStorage.updateBookMeta(bm.id, patch);
      }
      for (const sm of data.seriesMeta || []) {
        await ReaderStorage.saveSeriesMeta(sm);
      }
      for (const ann of data.annotations || []) {
        await ReaderStorage.saveAnnotation(ann);
      }
      if (Array.isArray(data.customGenres)) {
        state.customGenres = [...new Set([...state.customGenres, ...data.customGenres])];
        localStorage.setItem("reader_customGenres", JSON.stringify(state.customGenres));
      }
      await renderBookshelf();
      alert("تمت استعادة النسخة الاحتياطية بنجاح!");
    } catch {
      alert("ملف النسخة الاحتياطية غير صالح.");
    }
    e.target.value = "";
  });

  // Server Auto-Shutdown Heartbeat (Desktop/Browser only, skipped on Android)
  if (!window.ShimiPlatform?.isAndroid?.()) {
    function sendPing() {
      fetch("/api/ping", { cache: "no-store" }).catch(() => {});
    }
    sendPing();
    setInterval(sendPing, 10000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) sendPing();
    });
    window.addEventListener("pagehide", () => {
      navigator.sendBeacon?.("/api/bye");
    });
  }

  els.modeScrollBtn.addEventListener("click", () => setMode("scroll"));
  els.modeFlipBtn.addEventListener("click", () => setMode("flip"));
  if (els.modeWebtoonBtn) els.modeWebtoonBtn.addEventListener("click", () => setMode("webtoon"));
  els.spreadSelect.addEventListener("change", () => {
    state.spreadPref = els.spreadSelect.value;
    localStorage.setItem("reader_spread", state.spreadPref);
    refreshCurrentView();
  });
  els.flipDirSelect.addEventListener("change", () => {
    state.flipDir = els.flipDirSelect.value;
    localStorage.setItem("reader_flipDir", state.flipDir);
    refreshCurrentView();
  });

  els.soundBtn.addEventListener("click", () => {
    PaperSound.enabled = !PaperSound.enabled;
    localStorage.setItem("reader_sound", String(PaperSound.enabled));
    updateSoundBtn();
  });

  els.themeDots.forEach((dot) => dot.addEventListener("click", () => applyTheme(dot.dataset.theme)));
  els.dirSelect.addEventListener("change", () => {
    state.dirSetting = els.dirSelect.value;
    refreshCurrentView();
  });

  els.typoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.typoPanel.hidden = !els.typoPanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.typoPanel.hidden && !els.typoPanel.contains(e.target) && e.target !== els.typoBtn) {
      els.typoPanel.hidden = true;
    }
  });

  els.fontFamilySelect.addEventListener("change", () => {
    state.fontFamily = els.fontFamilySelect.value;
    localStorage.setItem("reader_fontFamily", state.fontFamily);
    refreshCurrentView();
  });
  els.marginSelect.addEventListener("change", () => {
    state.margin = els.marginSelect.value;
    localStorage.setItem("reader_margin", state.margin);
    refreshCurrentView();
  });
  els.fontDecBtn.addEventListener("click", () => {
    state.fontSize = Math.max(13, state.fontSize - 2);
    localStorage.setItem("reader_fontSize", String(state.fontSize));
    syncTypoUI();
    refreshCurrentView();
  });
  els.fontIncBtn.addEventListener("click", () => {
    state.fontSize = Math.min(32, state.fontSize + 2);
    localStorage.setItem("reader_fontSize", String(state.fontSize));
    syncTypoUI();
    refreshCurrentView();
  });
  els.lineDecBtn.addEventListener("click", () => {
    state.lineHeight = Math.max(1.25, +(state.lineHeight - 0.15).toFixed(2));
    localStorage.setItem("reader_lineHeight", String(state.lineHeight));
    syncTypoUI();
    refreshCurrentView();
  });
  els.lineIncBtn.addEventListener("click", () => {
    state.lineHeight = Math.min(2.5, +(state.lineHeight + 0.15).toFixed(2));
    localStorage.setItem("reader_lineHeight", String(state.lineHeight));
    syncTypoUI();
    refreshCurrentView();
  });

  els.tocBtn.addEventListener("click", () => openDrawer(els.tocDrawer));
  els.searchBtn.addEventListener("click", () => {
    openDrawer(els.searchDrawer);
    setTimeout(() => els.searchInput.focus(), 120);
  });
  els.notesBtn.addEventListener("click", () => openDrawer(els.notesDrawer));
  els.drawerBackdrop.addEventListener("click", closeAllDrawers);
  document.querySelectorAll(".close-drawer").forEach((b) => b.addEventListener("click", closeAllDrawers));

  els.bookmarkPageBtn.addEventListener("click", async () => {
    if (!state.book || !state.bookId) return;
    const existing = state.annotations.find((a) => a.type === "bookmark" && a.pageIndex === state.currentPage);
    if (existing) {
      await ReaderStorage.deleteAnnotation(existing.id);
      state.annotations = state.annotations.filter((a) => a.id !== existing.id);
    } else {
      const bm = {
        id: `bm_${Date.now()}`,
        bookId: state.bookId,
        type: "bookmark",
        pageIndex: state.currentPage,
        createdAt: Date.now(),
      };
      await ReaderStorage.saveAnnotation(bm);
      state.annotations.push(bm);
    }
    renderNotesList();
    updatePageIndicators();
  });

  els.exportNotesBtn.addEventListener("click", async () => {
    if (!state.book || !state.annotations.length) return;
    const lines = [`# ملاحظات وعلامات: ${state.book.title}`, ""];
    for (const ann of [...state.annotations].sort((a, b) => a.pageIndex - b.pageIndex)) {
      if (ann.type === "bookmark") lines.push(`- 🔖 صفحة ${ann.pageIndex + 1}`);
      else {
        lines.push(`- **صفحة ${ann.pageIndex + 1}**: "${ann.text}"`);
        if (ann.note) lines.push(`  - ملاحظة: ${ann.note}`);
      }
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const safeName = `${(state.book.title || "book").replace(/[\x5c/:*?<>|\x22]+/g, "_").slice(0, 60)}_notes.md`;
    if (window.ShimiPlatform?.isAndroid?.()) {
      await saveConvertedBlobNative(blob, safeName);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = safeName;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  async function runBookSearch() {
    if (!state.book) return;
    const q = els.searchInput.value.trim();
    if (!q) return;
    els.searchStatus.textContent = L("جاري البحث...", "Searching...");
    els.searchResults.innerHTML = "";

    const results = await state.book.search(q, (done, total) => {
      els.searchStatus.textContent = L(`جاري البحث... (${done} / ${total})`, `Searching... (${done} / ${total})`);
    });

    els.searchStatus.textContent = results.length
      ? L(`تم العثور على ${results.length} نتيجة`, `Found ${results.length} results`)
      : L("لم يتم العثور على نتائج.", "No results found.");
    for (const r of results) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      li.innerHTML = `<span>${r.snippet}</span><span class="item-page">${r.pageIndex + 1}</span>`;
      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(r.pageIndex);
      });
      els.searchResults.appendChild(li);
    }
  }
  els.runSearchBtn.addEventListener("click", runBookSearch);
  els.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runBookSearch();
  });

  els.thumbsBtn.addEventListener("click", toggleThumbnails);
  els.pageInput.addEventListener("change", () => {
    const num = parseInt(els.pageInput.value, 10);
    if (Number.isFinite(num)) goToPage(num - 1);
  });
  els.progressSlider.addEventListener("input", () => {
    const num = parseInt(els.progressSlider.value, 10);
    if (Number.isFinite(num)) goToPage(num - 1);
  });
  let androidImmersiveOn = false;
  els.fullscreenBtn.addEventListener("click", () => {
    if (window.ShimiPlatform?.isAndroid?.()) {
      androidImmersiveOn = !androidImmersiveOn;
      window.ShimiPlatform.setImmersiveMode(androidImmersiveOn);
      els.fullscreenBtn.classList.toggle("active-toggle", androidImmersiveOn);
      return;
    }
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  els.flipPrevBtn.addEventListener("click", () => turnPage(getFlipDirection() === "rtl" ? 1 : -1));
  els.flipNextBtn.addEventListener("click", () => turnPage(getFlipDirection() === "rtl" ? -1 : 1));

  els.slotLeft.addEventListener("click", () => {
    if (state.mode !== "flip" || window.getSelection()?.toString().trim()) return;
    turnPage(getFlipDirection() === "rtl" ? 1 : -1);
  });
  els.slotRight.addEventListener("click", () => {
    if (state.mode !== "flip" || window.getSelection()?.toString().trim()) return;
    if (!state.isSpread) {
      turnPage(1);
      return;
    }
    turnPage(getFlipDirection() === "rtl" ? -1 : 1);
  });

  let wheelLock = false;
  els.flipViewport.addEventListener(
    "wheel",
    (e) => {
      if (state.mode !== "flip" || !state.book || wheelLock) return;
      if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      wheelLock = true;
      turnPage(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
      setTimeout(() => { wheelLock = false; }, 420);
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDrawers();
      els.categoryModal.hidden = true;
      els.statsModal.hidden = true;
      els.shortcutsModal.hidden = true;
      els.typoPanel.hidden = true;
      els.eyeCarePanel.hidden = true;
      els.ttsPanel.hidden = true;
      if (state.focusMode) {
        state.focusMode = false;
        document.body.classList.remove("focus-mode", "focus-reveal");
        els.focusModeBtn.classList.remove("active-toggle");
      }
      if (state.magnifierOn) setMagnifier(false);
      return;
    }
    if (!state.book || document.activeElement === els.pageInput || document.activeElement === els.searchInput || document.activeElement === els.librarySearchInput) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      openDrawer(els.searchDrawer);
      setTimeout(() => els.searchInput.focus(), 100);
      return;
    }
    if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      els.focusModeBtn.click();
      return;
    }
    if (e.key.toLowerCase() === "b") {
      e.preventDefault();
      els.bookmarkPageBtn.click();
      return;
    }
    if (e.key.toLowerCase() === "t") {
      e.preventDefault();
      if (state.ttsPlaying) stopTts();
      else speakCurrentPage();
      return;
    }
    if (e.key.toLowerCase() === "z") {
      e.preventDefault();
      setMagnifier(!state.magnifierOn);
      return;
    }
    if (e.key === "?") {
      els.shortcutsModal.hidden = !els.shortcutsModal.hidden;
      return;
    }
    if (e.key === "]" && state.nextVolumeRecord) {
      e.preventDefault();
      openStoredBook(state.nextVolumeRecord.id);
      return;
    }
    if (e.key === "[" && state.prevVolumeRecord) {
      e.preventDefault();
      openStoredBook(state.prevVolumeRecord.id);
      return;
    }

    const dir = getFlipDirection();
    if (state.mode === "flip") {
      if (e.key === "ArrowRight") { e.preventDefault(); turnPage(dir === "rtl" ? -1 : 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); turnPage(dir === "rtl" ? 1 : -1); }
      else if (e.key === "PageDown" || e.key === " ") { e.preventDefault(); turnPage(1); }
      else if (e.key === "PageUp") { e.preventDefault(); turnPage(-1); }
    } else {
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goToPage(state.currentPage + 1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goToPage(state.currentPage - 1); }
    }
  });

  let dragCounter = 0;
  window.addEventListener("dragenter", (e) => {
    if (draggedBookId || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    dragCounter++;
    els.dropOverlay.hidden = false;
  });
  window.addEventListener("dragover", (e) => {
    if (draggedBookId || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
  });
  window.addEventListener("dragleave", () => {
    if (draggedBookId) return;
    dragCounter--;
    if (dragCounter <= 0) { dragCounter = 0; els.dropOverlay.hidden = true; }
  });
  window.addEventListener("drop", (e) => {
    if (draggedBookId || !e.dataTransfer?.files?.length) return;
    e.preventDefault();
    dragCounter = 0;
    els.dropOverlay.hidden = true;
    const file = e.dataTransfer?.files?.[0];
    if (file) openNewFile(file);
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (state.book) refreshCurrentView(); }, 180);
  });

  // =========================================================
  // MOBILE BOTTOM SHEET, TOUCH GESTURES, FOLDABLE & ANDROID HOOKS
  // =========================================================
  function closeMobileSheet() {
    if (els.mobileMenuSheet) els.mobileMenuSheet.hidden = true;
    if (els.mobileSheetBackdrop) els.mobileSheetBackdrop.hidden = true;
  }

  function openMobileSheet() {
    if (!els.mobileMenuSheet || !els.mobileSheetGrid) return;
    els.mobileSheetGrid.innerHTML = "";
    const hasBook = Boolean(state.book);
    const items = [];

    if (hasBook) {
      items.push(
        { icon: "🔍+", label: L("تكبير", "Zoom In"), onClick: () => adjustBookZoom(1) },
        { icon: "🔍−", label: L("تصغير", "Zoom Out"), onClick: () => adjustBookZoom(-1) },
        { icon: "🔎", label: L("عدسة التكبير", "Magnifier"), active: state.magnifierOn, onClick: () => setMagnifier(!state.magnifierOn) },
        { icon: "☀️", label: L("راحة العين", "Eye Care"), onClick: () => { els.eyeCarePanel.hidden = false; } },
        { icon: "👁️", label: L("وضع التركيز", "Focus Mode"), active: state.focusMode, onClick: () => els.focusModeBtn.click() }
      );
      if (state.book.type === "pdf" || state.book.isComic) {
        items.push(
          { icon: "✂️", label: L("قص الهوامش", "Auto-Crop"), active: state.autoCrop, onClick: () => els.pdfCropBtn.click() },
          { icon: "📷", label: L("حفظ الصفحة", "Save Page"), onClick: () => els.exportPageBtn.click() }
        );
      }
      if (!state.book.isComic) {
        items.push({ icon: "🗣️", label: L("قراءة صوتية", "Read Aloud"), active: state.ttsPlaying, onClick: () => { els.ttsPanel.hidden = false; } });
      }
      items.push({
        icon: "⇄",
        label: L("اتجاه القراءة", "Direction"),
        onClick: () => {
          const order = ["auto", "rtl", "ltr"];
          const next = order[(order.indexOf(state.dirSetting) + 1) % order.length];
          state.dirSetting = next;
          els.dirSelect.value = next;
          refreshCurrentView();
        },
      });
    }

    items.push(
      {
        icon: "🎨",
        label: L("تغيير المظهر", "Cycle Theme"),
        onClick: () => {
          const themes = ["light", "sepia", "dark", "amoled"];
          applyTheme(themes[(themes.indexOf(state.theme) + 1) % themes.length]);
        },
      },
      { icon: "📊", label: L("الإحصائيات", "Stats"), onClick: () => els.statsBtn.click() },
      { icon: "⛶", label: L("ملء الشاشة", "Fullscreen"), onClick: () => els.fullscreenBtn.click() }
    );

    for (const it of items) {
      const btn = document.createElement("button");
      btn.className = `mobile-sheet-item ${it.active ? "active-toggle" : ""}`;
      btn.innerHTML = `<span class="ms-icon">${it.icon}</span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        closeMobileSheet();
        it.onClick();
      });
      els.mobileSheetGrid.appendChild(btn);
    }
    els.mobileSheetBackdrop.hidden = false;
    els.mobileMenuSheet.hidden = false;
  }

  if (els.mobileMenuBtn) els.mobileMenuBtn.addEventListener("click", openMobileSheet);
  if (els.mobileSheetBackdrop) els.mobileSheetBackdrop.addEventListener("click", closeMobileSheet);

  // Touch Magnifier & Pinch-to-Zoom on readerMain
  let pinchStartDist = 0;
  let pinchStartZoom = 100;
  function updateMagnifierAt(clientX, clientY) {
    if (!state.magnifierOn || !state.book) return;
    els.readerMain.dispatchEvent(new MouseEvent("mousemove", { clientX, clientY, bubbles: false }));
  }

  els.readerMain.addEventListener("touchstart", (e) => {
    if (!state.book) return;
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartZoom = state.book.type === "epub" ? state.fontSize : state.pdfZoom;
    } else if (e.touches.length === 1 && state.magnifierOn) {
      updateMagnifierAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  els.readerMain.addEventListener("touchmove", (e) => {
    if (!state.book) return;
    if (e.touches.length === 2 && pinchStartDist > 0) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const scale = Math.hypot(dx, dy) / pinchStartDist;
      if (state.book.type !== "epub") {
        state.pdfZoom = Math.min(250, Math.max(70, Math.round(pinchStartZoom * scale)));
        if (state.mode === "flip") applyBookFrameTransform();
        updateZoomLabel();
      }
    } else if (e.touches.length === 1 && state.magnifierOn) {
      e.preventDefault();
      updateMagnifierAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  els.readerMain.addEventListener("touchend", (e) => {
    if (pinchStartDist > 0 && e.touches.length < 2) {
      pinchStartDist = 0;
      if (state.book && state.book.type !== "epub" && state.mode !== "flip") refreshCurrentView();
    }
    if (state.magnifierOn && e.touches.length === 0) {
      els.magnifierLens.hidden = true;
    }
  });

  // Foldable Device Posture Support (Galaxy Z Fold / Pixel Fold / Dual-Screen)
  window.onFoldStateChange = function (info) {
    if (!info) return;
    const posture = info.posture || "flat";
    const hingeW = Number(info.hingeWidth || 0);
    document.body.classList.remove("fold-book-posture", "fold-tabletop-posture", "fold-folded");
    if (posture === "book") {
      document.body.classList.add("fold-book-posture");
      document.documentElement.style.setProperty("--hinge-width", `${Math.max(24, hingeW)}px`);
      document.documentElement.style.setProperty("--hinge-gap", `${Math.max(0, Math.round(hingeW * 0.4))}px`);
      if (state.book && state.mode !== "flip") setMode("flip");
      else if (state.book) refreshCurrentView();
    } else if (posture === "tabletop") {
      document.body.classList.add("fold-tabletop-posture");
      if (state.book) refreshCurrentView();
    } else if (posture === "folded") {
      document.body.classList.add("fold-folded");
      if (state.book) refreshCurrentView();
    } else {
      document.documentElement.style.removeProperty("--hinge-width");
      document.documentElement.style.removeProperty("--hinge-gap");
      if (state.book) refreshCurrentView();
    }
  };

  // Android "Open With Shimi" External File Hook
  window.onOpenExternalFile = async function (fileInfo) {
    if (!fileInfo?.token || !fileInfo?.name) return;
    els.introModal.hidden = true;
    els.loadingText.textContent = L(`جاري فتح "${fileInfo.name}"...`, `Opening "${fileInfo.name}"...`);
    els.loadingOverlay.hidden = false;
    try {
      const buffer = await window.ShimiPlatform.readLocalFileBuffer(fileInfo.token);
      const id = `${fileInfo.name}_${fileInfo.size || buffer.byteLength}`;
      const existing = await ReaderStorage.getBook(id);
      const book = await BookEngine.loadBuffer(buffer, fileInfo.name);
      const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());
      await ReaderStorage.saveBook({
        id,
        fileName: fileInfo.name,
        title: existing?.title || book.title,
        type: book.type,
        folder: existing?.folder || "كتب فردية",
        categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
        author: existing?.author || book.author || "",
        year: existing?.year || book.year || "",
        publisher: existing?.publisher || book.publisher || "",
        synopsis: existing?.synopsis || book.synopsis || "",
        buffer,
        coverDataUrl,
        totalPages: book.totalPages,
        lastPage: existing?.lastPage || 0,
        lastOpened: Date.now(),
      });
      await activateBook(book, id, existing?.lastPage || 0);
    } catch (err) {
      console.error(err);
      uiAlert(err?.message || L("تعذر فتح الملف.", "Failed to open file."));
    } finally {
      els.loadingOverlay.hidden = true;
    }
  };

  // Android Hardware / Gesture Back Button Handler
  window.__shimiHandleBack = function () {
    if (!els.customDialogModal?.hidden) { els.customDialogCancelBtn.click(); return true; }
    if (!els.mobileMenuSheet?.hidden) { closeMobileSheet(); return true; }
    if (!els.categoryModal.hidden) { els.categoryModal.hidden = true; return true; }
    if (!els.bookDetailsModal.hidden) { els.bookDetailsModal.hidden = true; return true; }
    if (!els.converterModal.hidden) { els.converterModal.hidden = true; return true; }
    if (!els.statsModal.hidden) { els.statsModal.hidden = true; return true; }
    if (!els.shortcutsModal.hidden) { els.shortcutsModal.hidden = true; return true; }
    if (els.tocDrawer.classList.contains("open") || els.searchDrawer.classList.contains("open") || els.notesDrawer.classList.contains("open")) {
      closeAllDrawers();
      return true;
    }
    if (state.focusMode) { els.focusModeBtn.click(); return true; }
    if (state.book) { showLibrary(); return true; }
    if (state.activeFolder !== "ALL") {
      state.activeFolder = "ALL";
      renderBookshelf();
      return true;
    }
    return false;
  };

  // Init
  if (window.ShimiPlatform?.isAndroid?.() && els.shortcutsBtn) {
    els.shortcutsBtn.hidden = true;
  }
  applyDeviceReadingConstraints();
  ReaderI18n.apply(ReaderI18n.lang);
  applyTheme(state.theme);
  applyEyeCare();
  updateSoundBtn();
  syncTypoUI();
  setMode(state.mode, true);
  renderBookshelf().then(() => autoSyncWatchedFolders(false));
  setInterval(() => autoSyncWatchedFolders(false), 15000);
  window.addEventListener("focus", () => autoSyncWatchedFolders(false));
})();
=======
(() => {
  const $ = (id) => document.getElementById(id);

  const els = {
    libraryBtn: $("libraryBtn"),
    addSeriesBtn: $("addSeriesBtn"),
    fileInput: $("fileInput"),
    folderInput: $("folderInput"),
    tocBtn: $("tocBtn"),
    searchBtn: $("searchBtn"),
    bookmarkPageBtn: $("bookmarkPageBtn"),
    notesBtn: $("notesBtn"),
    bookTitle: $("bookTitle"),
    pageBadge: $("pageBadge"),
    pageInput: $("pageInput"),
    totalPagesLabel: $("totalPagesLabel"),
    modeScrollBtn: $("modeScrollBtn"),
    modeFlipBtn: $("modeFlipBtn"),
    modeWebtoonBtn: $("modeWebtoonBtn"),
    flipOptions: $("flipOptions"),
    spreadSelect: $("spreadSelect"),
    flipDirSelect: $("flipDirSelect"),
    coverOffsetBtn: $("coverOffsetBtn"),
    soundBtn: $("soundBtn"),
    typoBtn: $("typoBtn"),
    typoPanel: $("typoPanel"),
    zoomControls: $("zoomControls"),
    zoomOutBtn: $("zoomOutBtn"),
    zoomLabel: $("zoomLabel"),
    zoomInBtn: $("zoomInBtn"),
    magnifierBtn: $("magnifierBtn"),
    magnifierLens: $("magnifierLens"),
    pdfCropBtn: $("pdfCropBtn"),
    exportPageBtn: $("exportPageBtn"),
    blankPagesBtn: $("blankPagesBtn"),
    blankPagesToast: $("blankPagesToast"),
    blankPagesMsg: $("blankPagesMsg"),
    restoreBlanksBtn: $("restoreBlanksBtn"),
    closeBlankToastBtn: $("closeBlankToastBtn"),
    ttsBtn: $("ttsBtn"),
    ttsPanel: $("ttsPanel"),
    ttsPlayBtn: $("ttsPlayBtn"),
    ttsStopBtn: $("ttsStopBtn"),
    ttsRateSlider: $("ttsRateSlider"),
    ttsRateVal: $("ttsRateVal"),
    ttsAutoNext: $("ttsAutoNext"),
    eyeCareBtn: $("eyeCareBtn"),
    eyeCarePanel: $("eyeCarePanel"),
    brightnessSlider: $("brightnessSlider"),
    blueLightSlider: $("blueLightSlider"),
    contrastSlider: $("contrastSlider"),
    saturationSlider: $("saturationSlider"),
    nightDimToggle: $("nightDimToggle"),
    resetFiltersBtn: $("resetFiltersBtn"),
    focusModeBtn: $("focusModeBtn"),
    statsBtn: $("statsBtn"),
    statsModal: $("statsModal"),
    closeStatsBtn: $("closeStatsBtn"),
    statsGrid: $("statsGrid"),
    statsBars: $("statsBars"),
    shortcutsBtn: $("shortcutsBtn"),
    shortcutsModal: $("shortcutsModal"),
    closeShortcutsBtn: $("closeShortcutsBtn"),
    fontFamilySelect: $("fontFamilySelect"),
    fontDecBtn: $("fontDecBtn"),
    fontIncBtn: $("fontIncBtn"),
    fontSizeVal: $("fontSizeVal"),
    lineDecBtn: $("lineDecBtn"),
    lineIncBtn: $("lineIncBtn"),
    lineHeightVal: $("lineHeightVal"),
    marginSelect: $("marginSelect"),
    dirSelect: $("dirSelect"),
    themeDots: document.querySelectorAll(".theme-dot"),
    fullscreenBtn: $("fullscreenBtn"),
    tocDrawer: $("tocDrawer"),
    searchDrawer: $("searchDrawer"),
    notesDrawer: $("notesDrawer"),
    drawerBackdrop: $("drawerBackdrop"),
    tocList: $("tocList"),
    searchInput: $("searchInput"),
    runSearchBtn: $("runSearchBtn"),
    searchStatus: $("searchStatus"),
    searchResults: $("searchResults"),
    notesList: $("notesList"),
    exportNotesBtn: $("exportNotesBtn"),
    readerMain: $("readerMain"),
    libraryScreen: $("libraryScreen"),
    continueBanner: $("continueBanner"),
    backupBtn: $("backupBtn"),
    restoreInput: $("restoreInput"),
    bookshelfSection: $("bookshelfSection"),
    folderPills: $("folderPills"),
    sortBySelect: $("sortBySelect"),
    sortOrderBtn: $("sortOrderBtn"),
    librarySearchScope: $("librarySearchScope"),
    librarySearchInput: $("librarySearchInput"),
    foldersContainer: $("foldersContainer"),
    categoryModal: $("categoryModal"),
    catModalTitle: $("catModalTitle"),
    closeCatModalBtn: $("closeCatModalBtn"),
    catSearchInput: $("catSearchInput"),
    addCustomCatBtn: $("addCustomCatBtn"),
    catSectionsContainer: $("catSectionsContainer"),
    cancelCatBtn: $("cancelCatBtn"),
    saveCatBtn: $("saveCatBtn"),
    loadingOverlay: $("loadingOverlay"),
    loadingText: $("loadingText"),
    scrollViewport: $("scrollViewport"),
    flipViewport: $("flipViewport"),
    bookFrame: $("bookFrame"),
    slotLeft: $("slotLeft"),
    slotRight: $("slotRight"),
    flipSheet: $("flipSheet"),
    flipFront: $("flipFront"),
    flipBack: $("flipBack"),
    flipShadow: $("flipShadow"),
    flipPrevBtn: $("flipPrevBtn"),
    flipNextBtn: $("flipNextBtn"),
    selectionPopover: $("selectionPopover"),
    addNoteBtn: $("addNoteBtn"),
    translateBtn: $("translateBtn"),
    copyTextBtn: $("copyTextBtn"),
    translateToast: $("translateToast"),
    translateToastBody: $("translateToastBody"),
    closeTranslateBtn: $("closeTranslateBtn"),
    nextVolumeBanner: $("nextVolumeBanner"),
    nextVolLabel: $("nextVolLabel"),
    nextVolBtn: $("nextVolBtn"),
    blueLightOverlay: $("blueLightOverlay"),
    seriesCustomFields: $("seriesCustomFields"),
    seriesCoverRow: $("seriesCoverRow"),
    editTitleLabel: $("editTitleLabel"),
    editTitleInput: $("editTitleInput"),
    moveSeriesRow: $("moveSeriesRow"),
    bookSeriesSelect: $("bookSeriesSelect"),
    addToSeriesInput: $("addToSeriesInput"),
    dailyGoalInput: $("dailyGoalInput"),
    dailyGoalFill: $("dailyGoalFill"),
    dailyGoalText: $("dailyGoalText"),
    introModal: $("introModal"),
    introLangBtn: $("introLangBtn"),
    langToggleBtn: $("langToggleBtn"),
    introTiktokBtn: $("introTiktokBtn"),
    introKofiBtn: $("introKofiBtn"),
    closeIntroBtn: $("closeIntroBtn"),
    openConverterBtn: $("openConverterBtn"),
    converterModal: $("converterModal"),
    closeConvBtn: $("closeConvBtn"),
    cancelConvBtn: $("cancelConvBtn"),
    convFileInput: $("convFileInput"),
    convLibrarySelect: $("convLibrarySelect"),
    convPdfModeRow: $("convPdfModeRow"),
    convPdfModeSelect: $("convPdfModeSelect"),
    convComicTargetRow: $("convComicTargetRow"),
    convComicTargetSelect: $("convComicTargetSelect"),
    convAddToLib: $("convAddToLib"),
    convProgressBar: $("convProgressBar"),
    convProgressFill: $("convProgressFill"),
    convStatusText: $("convStatusText"),
    saveConvAsBtn: $("saveConvAsBtn"),
    startConvertBtn: $("startConvertBtn"),
    seriesAuthorInput: $("seriesAuthorInput"),
    seriesYearInput: $("seriesYearInput"),
    seriesPublisherInput: $("seriesPublisherInput"),
    fetchTypeSelect: $("fetchTypeSelect"),
    fetchGenresBtn: $("fetchGenresBtn"),
    fetchStatusLabel: $("fetchStatusLabel"),
    seriesCoverInput: $("seriesCoverInput"),
    clearSeriesCoverBtn: $("clearSeriesCoverBtn"),
    seriesSynopsisInput: $("seriesSynopsisInput"),
    bookDetailsModal: $("bookDetailsModal"),
    bdTitle: $("bdTitle"),
    closeBdModalBtn: $("closeBdModalBtn"),
    bdCoverBox: $("bdCoverBox"),
    bdAuthor: $("bdAuthor"),
    bdYear: $("bdYear"),
    bdPublisher: $("bdPublisher"),
    bdPages: $("bdPages"),
    bdCats: $("bdCats"),
    bdSynopsis: $("bdSynopsis"),
    editBdMetaBtn: $("editBdMetaBtn"),
    deleteBdBookBtn: $("deleteBdBookBtn"),
    startReadingBtn: $("startReadingBtn"),
    deleteItemModalBtn: $("deleteItemModalBtn"),
    thumbsStrip: $("thumbsStrip"),
    thumbsBtn: $("thumbsBtn"),
    bottomBar: $("bottomBar"),
    progressSlider: $("progressSlider"),
    progressPct: $("progressPct"),
    dropOverlay: $("dropOverlay"),
    mobileMenuBtn: $("mobileMenuBtn"),
    mobileMenuSheet: $("mobileMenuSheet"),
    mobileSheetBackdrop: $("mobileSheetBackdrop"),
    mobileSheetGrid: $("mobileSheetGrid"),
    customDialogModal: $("customDialogModal"),
    customDialogTitle: $("customDialogTitle"),
    customDialogMsg: $("customDialogMsg"),
    customDialogInput: $("customDialogInput"),
    closeCustomDialogBtn: $("closeCustomDialogBtn"),
    customDialogCancelBtn: $("customDialogCancelBtn"),
    customDialogOkBtn: $("customDialogOkBtn"),
  };

  const state = {
    book: null,
    bookId: "",
    mode: localStorage.getItem("reader_mode") || "scroll",
    theme: localStorage.getItem("reader_theme") || "sepia",
    spreadPref: localStorage.getItem("reader_spread") || "auto",
    flipDir: localStorage.getItem("reader_flipDir") || "auto",
    coverOffset: false,
    fontSize: parseInt(localStorage.getItem("reader_fontSize") || "19", 10),
    lineHeight: parseFloat(localStorage.getItem("reader_lineHeight") || "1.75"),
    fontFamily: localStorage.getItem("reader_fontFamily") || '"Segoe UI", Tahoma, Arial, sans-serif',
    margin: localStorage.getItem("reader_margin") || "normal",
    dirSetting: "auto",
    currentPage: 0,
    isSpread: true,
    pageW: 500,
    pageH: 700,
    isFlipping: false,
    thumbsOpen: false,
    activeFolder: "ALL",
    activeCategoryFilter: "ALL",
    sortBy: localStorage.getItem("reader_sortBy") || "name",
    sortOrder: localStorage.getItem("reader_sortOrder") || "asc",
    librarySearchScope: "all",
    libraryQuery: "",
    editingCatBookId: "",
    editingCatFolderName: "",
    editingQueryName: "",
    editingIsArabic: false,
    editingCatFolderBooks: [],
    editingSeriesCover: null,
    editingCategories: new Set(),
    previewBookRecord: null,
    brightness: parseInt(localStorage.getItem("reader_brightness") || "100", 10),
    blueLight: parseInt(localStorage.getItem("reader_blueLight") || "0", 10),
    contrast: parseInt(localStorage.getItem("reader_contrast") || "100", 10),
    saturation: parseInt(localStorage.getItem("reader_saturation") || "100", 10),
    nightDim: localStorage.getItem("reader_nightDim") === "true",
    autoCrop: localStorage.getItem("reader_autoCrop") === "true",
    pdfZoom: 100,
    panX: 0,
    panY: 0,
    prevVolumeRecord: null,
    magnifierOn: false,
    magnifierZoom: 2.1,
    dailyGoal: parseInt(localStorage.getItem("reader_dailyGoal") || "25", 10),
    addingToSeriesName: "",
    activeBookFolder: "",
    keepBlanks: false,
    ttsPlaying: false,
    ttsRate: parseFloat(localStorage.getItem("reader_ttsRate") || "1.0"),
    lastTrackedKey: "",
    focusMode: false,
    nextVolumeRecord: null,
    customGenres: JSON.parse(localStorage.getItem("reader_customGenres") || "[]"),
    annotations: [],
    pendingSelection: null,
    scrollObserver: null,
    renderedScrollPages: new Set(),
  };

  /* =========================================================
     THEME, SOUND & TYPOGRAPHY
     ========================================================= */
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem("reader_theme", theme);
    document.body.classList.remove("theme-light", "theme-sepia", "theme-dark", "theme-amoled");
    document.body.classList.add(`theme-${theme}`);
    els.themeDots.forEach((dot) => dot.classList.toggle("active", dot.dataset.theme === theme));
    window.ShimiPlatform?.setSystemTheme(theme);
    if (state.book?.type === "pdf") refreshCurrentView();
  }

  /* Custom In-App Dialogs (Mobile & Desktop Friendly) */
  function showCustomDialog({ title, message, showInput = false, defaultValue = "", showCancel = true }) {
    return new Promise((resolve) => {
      if (!els.customDialogModal) {
        if (showInput) resolve(prompt(message, defaultValue));
        else if (showCancel) resolve(confirm(message));
        else { alert(message); resolve(true); }
        return;
      }
      els.customDialogTitle.textContent = title || L("تنبيه", "Notice");
      els.customDialogMsg.textContent = message || "";
      els.customDialogInput.hidden = !showInput;
      els.customDialogInput.value = defaultValue || "";
      els.customDialogCancelBtn.hidden = !showCancel;
      els.customDialogModal.hidden = false;
      if (showInput) setTimeout(() => els.customDialogInput.focus(), 60);

      const cleanup = (result) => {
        els.customDialogModal.hidden = true;
        els.customDialogOkBtn.removeEventListener("click", onOk);
        els.customDialogCancelBtn.removeEventListener("click", onCancel);
        els.closeCustomDialogBtn.removeEventListener("click", onCancel);
        els.customDialogInput.removeEventListener("keydown", onKey);
        resolve(result);
      };
      const onOk = () => cleanup(showInput ? els.customDialogInput.value : true);
      const onCancel = () => cleanup(showInput ? null : false);
      const onKey = (e) => {
        if (e.key === "Enter") onOk();
        else if (e.key === "Escape") onCancel();
      };
      els.customDialogOkBtn.addEventListener("click", onOk);
      els.customDialogCancelBtn.addEventListener("click", onCancel);
      els.closeCustomDialogBtn.addEventListener("click", onCancel);
      if (showInput) els.customDialogInput.addEventListener("keydown", onKey);
    });
  }
  const uiConfirm = (message, title = L("تأكيد", "Confirm")) => showCustomDialog({ title, message, showCancel: true });
  const uiPrompt = (message, defaultValue = "", title = L("تعديل", "Edit")) => showCustomDialog({ title, message, showInput: true, defaultValue, showCancel: true });
  const uiAlert = (message, title = L("تنبيه", "Notice")) => showCustomDialog({ title, message, showCancel: false });

  function updateSoundBtn() {
    els.soundBtn.textContent = PaperSound.enabled ? "🔊" : "🔇";
  }

  function syncTypoUI() {
    els.fontSizeVal.textContent = String(state.fontSize);
    els.lineHeightVal.textContent = state.lineHeight.toFixed(2);
    els.fontFamilySelect.value = state.fontFamily;
    els.marginSelect.value = state.margin;
    els.spreadSelect.value = state.spreadPref;
    els.flipDirSelect.value = state.flipDir;
  }

  function getEffectiveDirection() {
    if (state.dirSetting !== "auto") return state.dirSetting;
    return state.book?.defaultDirection || "ltr";
  }

  function getFlipDirection() {
    if (state.flipDir !== "auto") return state.flipDir;
    return getEffectiveDirection();
  }

  function getRenderOpts(extra = {}) {
    return {
      width: state.pageW,
      height: state.pageH,
      theme: state.theme,
      fontSize: state.fontSize,
      lineHeight: state.lineHeight,
      fontFamily: state.fontFamily,
      margin: state.margin,
      direction: getEffectiveDirection(),
      autoCrop: state.autoCrop,
      webtoon: state.mode === "webtoon",
      hideBlanks: !state.keepBlanks,
      annotations: state.annotations,
      ...extra,
    };
  }

  /* =========================================================
     READING STATS & TEXT-TO-SPEECH (TTS)
     ========================================================= */
  function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem("reader_stats") || '{"totalPages":0,"totalSeconds":0,"daily":{}}');
    } catch {
      return { totalPages: 0, totalSeconds: 0, daily: {} };
    }
  }

  function saveStats(st) {
    localStorage.setItem("reader_stats", JSON.stringify(st));
  }

  function recordPageRead(bookId, pageIdx) {
    const key = `${bookId}_${pageIdx}`;
    if (!bookId || state.lastTrackedKey === key) return;
    state.lastTrackedKey = key;
    const st = loadStats();
    const today = getTodayKey();
    st.totalPages = (st.totalPages || 0) + 1;
    st.daily[today] = st.daily[today] || { pages: 0, seconds: 0 };
    st.daily[today].pages += 1;
    saveStats(st);
  }

  setInterval(() => {
    if (state.book && !document.hidden) {
      const st = loadStats();
      const today = getTodayKey();
      st.totalSeconds = (st.totalSeconds || 0) + 15;
      st.daily[today] = st.daily[today] || { pages: 0, seconds: 0 };
      st.daily[today].seconds += 15;
      saveStats(st);
    }
  }, 15000);

  async function renderStatsModal() {
    const st = loadStats();
    const books = await ReaderStorage.getAllBooks();
    const completedCount = books.filter((b) => getBookStatus(b).key === "done").length;

    // Compute streak
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = d.toISOString().slice(0, 10);
      if (st.daily[k]?.pages > 0 || st.daily[k]?.seconds > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }

    const mins = Math.round((st.totalSeconds || 0) / 60);
    const todayPages = st.daily[getTodayKey()]?.pages || 0;
    const goal = Math.max(1, state.dailyGoal || 25);
    const goalPct = Math.min(100, Math.round((todayPages / goal) * 100));
    els.dailyGoalInput.value = String(goal);
    els.dailyGoalFill.style.width = `${goalPct}%`;
    els.dailyGoalText.textContent = L(
      `${todayPages} / ${goal} صفحة اليوم (${goalPct}%)`,
      `${todayPages} / ${goal} pages today (${goalPct}%)`
    );

    els.statsGrid.innerHTML = `
      <div class="stat-box"><div class="stat-val">${st.totalPages || 0}</div><div class="stat-lbl">${L("إجمالي الصفحات", "Total Pages")}</div></div>
      <div class="stat-box"><div class="stat-val">${mins} ${L("د", "m")}</div><div class="stat-lbl">${L("وقت القراءة", "Reading Time")}</div></div>
      <div class="stat-box"><div class="stat-val">🔥 ${streak}</div><div class="stat-lbl">${L("سلسلة الأيام", "Day Streak")}</div></div>
      <div class="stat-box"><div class="stat-val">${completedCount}</div><div class="stat-lbl">${L("كتب مكتملة", "Completed")}</div></div>
    `;

    // Last 7 days bar chart
    els.statsBars.innerHTML = "";
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const k = dt.toISOString().slice(0, 10);
      days.push({ label: k.slice(5), pages: st.daily[k]?.pages || 0 });
    }
    const maxP = Math.max(1, ...days.map((x) => x.pages));
    for (const day of days) {
      const col = document.createElement("div");
      col.className = "stat-bar-col";
      const hPct = Math.round((day.pages / maxP) * 76);
      col.innerHTML = `
        <div class="stat-bar-fill" style="height:${Math.max(3, hPct)}px" title="${day.pages} صفحة"></div>
        <span class="stat-bar-day">${day.label}</span>
      `;
      els.statsBars.appendChild(col);
    }
  }

  function stopTts() {
    state.ttsPlaying = false;
    if (window.ShimiPlatform) window.ShimiPlatform.ttsStop();
    else window.speechSynthesis?.cancel();
    els.ttsPlayBtn.textContent = L("▶ تشغيل", "▶ Play");
    els.ttsBtn.classList.remove("active-toggle");
  }

  async function speakCurrentPage() {
    const supported = window.ShimiPlatform ? window.ShimiPlatform.ttsSupported() : Boolean(window.speechSynthesis);
    if (!state.book || !supported) {
      uiAlert(L("الجهاز لا يدعم القراءة الصوتية.", "Speech synthesis is not supported."));
      return;
    }
    if (window.ShimiPlatform) window.ShimiPlatform.ttsStop();
    else window.speechSynthesis?.cancel();

    const text = await state.book.getPageText(state.currentPage);
    if (!text) {
      els.ttsPlayBtn.textContent = L("▶ تشغيل", "▶ Play");
      state.ttsPlaying = false;
      return;
    }
    state.ttsPlaying = true;
    els.ttsPlayBtn.textContent = L("⏸ إيقاف مؤقت", "⏸ Pause");
    els.ttsBtn.classList.add("active-toggle");

    const hasArabic = /[\u0600-\u06FF]/.test(text);
    const lang = hasArabic ? "ar-SA" : "en-US";
    const onEnd = () => {
      if (!state.ttsPlaying) return;
      if (els.ttsAutoNext.checked && state.currentPage + 1 < state.book.totalPages) {
        if (state.mode === "flip") turnPage(1).then(() => speakCurrentPage());
        else {
          goToPage(state.currentPage + 1);
          setTimeout(() => speakCurrentPage(), 350);
        }
      } else {
        stopTts();
      }
    };

    if (window.ShimiPlatform) {
      window.ShimiPlatform.ttsSpeak(text, lang, state.ttsRate, onEnd);
    } else {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = state.ttsRate;
      utter.onend = onEnd;
      window.speechSynthesis.speak(utter);
    }
  }

  /* =========================================================
     GENRES, NATURAL SORT & SERVER HEARTBEAT
     ========================================================= */
  const REGULAR_GENRES = [
    "روايات وأدب",
    "خيال علمي",
    "فانتازيا",
    "غموض وإثارة",
    "رعب",
    "تاريخ وسير ذاتية",
    "علوم وتقنية",
    "برمجة وحاسوب",
    "تطوير ذات وعلم نفس",
    "فلسفة وفكر",
    "دين وإسلاميات",
    "اقتصاد وأعمال",
    "تعليمي وأكاديمي",
    "مانجا وكوميكس",
    "شعر ومسرح",
    "فنون وتصميم",
    "سفر وجغرافيا",
  ];

  const LIGHT_NOVEL_GENRES = [
    "إيسيكاي (Isekai)",
    "شونين (Shounen)",
    "شوجو (Shoujo)",
    "سينين (Seinen)",
    "رومانسي (Romance)",
    "أكشن ومغامرات (Action)",
    "حريم (Harem)",
    "شريحة من الحياة (Slice of Life)",
    "مدرسي (School Life)",
    "كوميدي (Comedy)",
    "خارق للطبيعة (Supernatural)",
    "سحر وعوالم خيالية (Magic)",
    "تجسيد وتناسخ (Reincarnation)",
    "ألعاب وواقع افتراضي (LitRPG / VRMMO)",
    "فنون قتالية وزراعة (Xianxia / Martial Arts)",
    "درامي ونفسي (Psychological)",
    "رعب وبقاء (Dark / Survival)",
    "ميكا (Mecha)",
    "غموض وتحقيق (Mystery)",
    "تاريخي (Historical)",
  ];

  const naturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

  function compareSiblingsByOrder(a, b) {
    const ao = typeof a.customOrder === "number" ? a.customOrder : null;
    const bo = typeof b.customOrder === "number" ? b.customOrder : null;
    if (ao !== null && bo !== null && ao !== bo) return ao - bo;
    if (ao !== null && bo === null) return -1;
    if (ao === null && bo !== null) return 1;
    return naturalCollator.compare(a.title || a.fileName || "", b.title || b.fileName || "");
  }

  function compareBooks(a, b) {
    const dir = state.sortOrder === "desc" ? -1 : 1;
    if (state.sortBy === "custom") {
      return compareSiblingsByOrder(a, b) * dir;
    }
    if (state.sortBy === "recent") {
      return ((a.lastOpened || 0) - (b.lastOpened || 0)) * dir;
    }
    if (state.sortBy === "category") {
      const catA = (a.categories && a.categories[0]) || "zzz_بدون تصنيف";
      const catB = (b.categories && b.categories[0]) || "zzz_بدون تصنيف";
      const cmp = naturalCollator.compare(catA, catB);
      if (cmp !== 0) return cmp * dir;
    }
    if ((a.folder || "") && a.folder === b.folder) {
      return compareSiblingsByOrder(a, b) * dir;
    }
    return naturalCollator.compare(a.title || a.fileName || "", b.title || b.fileName || "") * dir;
  }

  async function saveCustomOrderList(ordered) {
    state.sortBy = "custom";
    state.sortOrder = "asc";
    localStorage.setItem("reader_sortBy", "custom");
    localStorage.setItem("reader_sortOrder", "asc");
    await Promise.all(
      ordered.map((item, i) => ReaderStorage.updateBookMeta(item.id, { customOrder: i }))
    );
    await renderBookshelf();
  }

  async function moveBookOrderInSeries(bookId, directionDelta, currentList) {
    const idx = currentList.findIndex((x) => x.id === bookId);
    if (idx === -1) return;
    const targetIdx = idx + directionDelta;
    if (targetIdx < 0 || targetIdx >= currentList.length) return;

    const ordered = [...currentList];
    const [moved] = ordered.splice(idx, 1);
    ordered.splice(targetIdx, 0, moved);

    await saveCustomOrderList(ordered);
  }

  async function moveBookToIndex(fromBookId, toBookId, currentList) {
    const fromIdx = currentList.findIndex((x) => x.id === fromBookId);
    const toIdx = currentList.findIndex((x) => x.id === toBookId);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;

    const ordered = [...currentList];
    const [moved] = ordered.splice(fromIdx, 1);
    ordered.splice(toIdx, 0, moved);

    await saveCustomOrderList(ordered);
  }

  async function renameChapterInline(b) {
    const promptMsg = L(
      "اكتب الاسم الجديد للفصل / الكتاب:",
      "Enter new chapter / book display name:"
    );
    const nextTitle = await uiPrompt(promptMsg, b.title || b.fileName || "", L("تغيير الاسم", "Rename"));
    if (nextTitle === null) return;
    const trimmed = nextTitle.trim();
    if (!trimmed || trimmed === b.title) return;
    await ReaderStorage.updateBookMeta(b.id, { title: trimmed });
    if (state.bookId === b.id) {
      els.bookTitle.textContent = trimmed;
    }
    await renderBookshelf();
  }

  function applyEyeCare() {
    els.brightnessSlider.value = String(state.brightness);
    els.blueLightSlider.value = String(state.blueLight);
    if (els.contrastSlider) els.contrastSlider.value = String(state.contrast);
    if (els.saturationSlider) els.saturationSlider.value = String(state.saturation);
    if (els.nightDimToggle) els.nightDimToggle.checked = state.nightDim;
    els.readerMain.style.filter = `brightness(${state.brightness / 100}) contrast(${state.contrast / 100}) saturate(${state.saturation / 100})`;
    els.blueLightOverlay.style.background = `rgba(255, 145, 0, ${state.blueLight / 100})`;
    document.body.classList.toggle("manga-night-dim", state.nightDim);
  }

  function getBookStatus(b) {
    if (b.status === "done") return { key: "done", label: L("✓ مكتمل", "✓ Done"), cls: "status-done" };
    if (b.status === "plan") return { key: "plan", label: L("📌 لاحقاً", "📌 Plan"), cls: "status-plan" };
    if (b.totalPages > 1 && (b.lastPage || 0) >= b.totalPages - 1) return { key: "done", label: L("✓ مكتمل", "✓ Done"), cls: "status-done" };
    if ((b.lastPage || 0) > 0) return { key: "reading", label: L("قيد القراءة", "Reading"), cls: "status-reading" };
    return { key: "unread", label: L("لم يُقرأ", "Unread"), cls: "status-unread" };
  }

  function updateSortUI() {
    els.sortBySelect.value = state.sortBy;
    const isEn = window.ReaderI18n?.lang === "en";
    els.sortOrderBtn.textContent =
      state.sortOrder === "asc" ? (isEn ? "⬆️ Ascending" : "⬆️ تصاعدي") : (isEn ? "⬇️ Descending" : "⬇️ تنازلي");
  }

  /* =========================================================
     LIBRARY / BOOKSHELF (WITH FOLDERS & CATEGORIES)
     ========================================================= */
  let isDeletingLibraryItem = false;
  let syncGeneration = 0;
  const deletedFoldersSession = new Set();

  async function deleteSeries(folderName, booksInFolder) {
    isDeletingLibraryItem = true;
    try {
      const msg = L(
        `هل أنت متأكد من حذف سلسلة "${folderName}" وجميع كتبها (${booksInFolder.length} كتاب)؟`,
        `Delete series "${folderName}" and all ${booksInFolder.length} books inside it?`
      );
      if (!(await uiConfirm(msg, L("حذف السلسلة", "Delete Series")))) return;
      syncGeneration++;
      deletedFoldersSession.add(folderName);
      // Delete seriesMeta FIRST so any auto-sync stops watching this folder immediately
      await ReaderStorage.deleteSeriesMeta(folderName);
      await Promise.all(booksInFolder.map((b) => ReaderStorage.deleteBook(b.id)));
      if (state.activeFolder === folderName) state.activeFolder = "ALL";
      await renderBookshelf();
    } finally {
      setTimeout(() => { isDeletingLibraryItem = false; }, 600);
    }
  }

  async function deleteSingleBook(bookId, bookTitle) {
    isDeletingLibraryItem = true;
    try {
      const msg = L(
        `هل تريد حذف كتاب "${bookTitle}" من المكتبة؟`,
        `Delete "${bookTitle}" from your library?`
      );
      if (!(await uiConfirm(msg, L("حذف الكتاب", "Delete Book")))) return;
      syncGeneration++;
      const existingRec = await ReaderStorage.getBook(bookId);
      if (existingRec?.folder && existingRec.folder !== "كتب فردية") {
        const metaMap = await ReaderStorage.getAllSeriesMeta();
        const meta = metaMap.get(existingRec.folder);
        if (meta?.folderPath && existingRec.fileName) {
          const ignored = new Set(meta.ignoredFiles || []);
          ignored.add(existingRec.fileName);
          await ReaderStorage.saveSeriesMeta({
            ...meta,
            ignoredFiles: Array.from(ignored),
          });
        }
      }
      await ReaderStorage.deleteBook(bookId);
      await renderBookshelf();
    } finally {
      setTimeout(() => { isDeletingLibraryItem = false; }, 600);
    }
  }

  function createBookCard(b) {
    const card = document.createElement("div");
    card.className = "book-card";

    const coverBox = document.createElement("div");
    coverBox.className = "book-cover-box";
    if (b.coverDataUrl) {
      const img = document.createElement("img");
      img.src = b.coverDataUrl;
      img.alt = b.title;
      coverBox.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "book-cover-fallback";
      fb.textContent = b.title;
      coverBox.appendChild(fb);
    }

    const typeTag = document.createElement("span");
    typeTag.className = "book-type-tag";
    typeTag.textContent = b.type;
    coverBox.appendChild(typeTag);

    const catBtn = document.createElement("button");
    catBtn.className = "book-cat-btn";
    catBtn.title = "تحديد التصنيفات";
    catBtn.textContent = "🏷️";
    catBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCategoryModal(b);
    });
    coverBox.appendChild(catBtn);

    const delBtn = document.createElement("button");
    delBtn.className = "book-delete-btn";
    delBtn.title = "حذف من المكتبة";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSingleBook(b.id, b.title);
    });
    coverBox.appendChild(delBtn);

    const pct = b.totalPages > 1 ? Math.round(((b.lastPage || 0) / (b.totalPages - 1)) * 100) : 100;
    const info = document.createElement("div");
    info.className = "book-card-info";

    const catsHtml = (b.categories || [])
      .slice(0, 3)
      .map((c) => `<span class="book-cat-badge">${c}</span>`)
      .join("");

    info.innerHTML = `
      <div class="book-card-title" title="${b.title}">${b.title}</div>
      ${catsHtml ? `<div class="book-card-cats">${catsHtml}</div>` : ""}
      <div class="book-card-progress"><div style="width:${pct}%"></div></div>
      <div class="book-card-meta">صفحة ${(b.lastPage || 0) + 1} من ${b.totalPages || "?"} (${pct}%)</div>
    `;

    const openHandler = () => {
      if (!b.folder || b.folder === "كتب فردية") openBookDetails(b);
      else openStoredBook(b.id);
    };
    coverBox.addEventListener("click", openHandler);
    info.addEventListener("click", openHandler);

    card.appendChild(coverBox);
    card.appendChild(info);
    return card;
  }

  let draggedBookId = null;

  function createBookRow(b, siblingList = null, indexInList = -1) {
    const row = document.createElement("div");
    row.className = "book-row-card";

    if (siblingList && siblingList.length > 1) {
      row.draggable = true;
      row.dataset.bookId = b.id;
      const handle = document.createElement("span");
      handle.className = "chapter-drag-handle";
      handle.title = L("اسحب لإعادة الترتيب", "Drag to reorder");
      handle.textContent = "⋮⋮";
      handle.addEventListener("click", (e) => e.stopPropagation());

      // Touch drag-to-reorder for Mobile / Tablet / Foldable
      let touchHoverRow = null;
      handle.addEventListener("touchstart", (e) => {
        e.stopPropagation();
        draggedBookId = b.id;
        row.classList.add("dragging");
      }, { passive: true });
      handle.addEventListener("touchmove", (e) => {
        if (!draggedBookId) return;
        e.preventDefault();
        const t = e.touches[0];
        const target = document.elementFromPoint(t.clientX, t.clientY)?.closest(".book-row-card");
        if (touchHoverRow && touchHoverRow !== target) touchHoverRow.classList.remove("drag-over");
        if (target && target !== row && target.dataset.bookId) {
          target.classList.add("drag-over");
          touchHoverRow = target;
        }
      }, { passive: false });
      handle.addEventListener("touchend", () => {
        row.classList.remove("dragging");
        if (touchHoverRow) {
          touchHoverRow.classList.remove("drag-over");
          const targetId = touchHoverRow.dataset.bookId;
          touchHoverRow = null;
          if (targetId && draggedBookId && targetId !== draggedBookId) {
            const fromId = draggedBookId;
            draggedBookId = null;
            moveBookToIndex(fromId, targetId, siblingList);
            return;
          }
        }
        draggedBookId = null;
      });
      row.appendChild(handle);

      row.addEventListener("dragstart", (e) => {
        draggedBookId = b.id;
        row.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", b.id);
      });
      row.addEventListener("dragend", () => {
        draggedBookId = null;
        row.classList.remove("dragging");
      });
      row.addEventListener("dragover", (e) => {
        if (!draggedBookId || draggedBookId === b.id) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => {
        row.classList.remove("drag-over");
      });
      row.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        row.classList.remove("drag-over");
        if (draggedBookId && draggedBookId !== b.id) {
          const fromId = draggedBookId;
          draggedBookId = null;
          moveBookToIndex(fromId, b.id, siblingList);
        }
      });
    }

    const cover = document.createElement("div");
    cover.className = "book-row-cover";
    if (b.coverDataUrl) {
      const img = document.createElement("img");
      img.src = b.coverDataUrl;
      img.alt = b.title;
      cover.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "book-row-cover-fb";
      fb.textContent = b.type.toUpperCase();
      cover.appendChild(fb);
    }

    const pct = b.totalPages > 1 ? Math.round(((b.lastPage || 0) / (b.totalPages - 1)) * 100) : 100;
    const st = getBookStatus(b);
    const catsHtml = (b.categories || [])
      .slice(0, 4)
      .map((c) => `<span class="book-cat-badge">${T_GENRE(c)}</span>`)
      .join("");

    const orderBadge = siblingList && indexInList >= 0
      ? `<span class="chapter-order-badge">#${indexInList + 1}</span>`
      : "";

    const info = document.createElement("div");
    info.className = "book-row-info";
    info.innerHTML = `
      <div class="book-row-title-wrap">
        ${orderBadge}
        <div class="book-row-title" title="${b.title}">${b.title}</div>
      </div>
      ${catsHtml ? `<div class="book-card-cats">${catsHtml}</div>` : ""}
      <div class="book-row-meta">
        <span class="status-badge ${st.cls}">${st.label}</span>
        <span>${b.type.toUpperCase()}</span>
        <span>📅 ${b.year || L("غير محدد", "N/A")}</span>
        <span>${L(`صفحة ${(b.lastPage || 0) + 1} من ${b.totalPages || "?"}`, `Page ${(b.lastPage || 0) + 1} of ${b.totalPages || "?"}`)} (${pct}%)</span>
        <div class="book-row-progress"><div style="width:${pct}%"></div></div>
      </div>
    `;

    const actions = document.createElement("div");
    actions.className = "book-row-actions";

    if (siblingList && siblingList.length > 1) {
      const upBtn = document.createElement("button");
      upBtn.className = "btn btn-icon";
      upBtn.title = L("تحريك الفصل للأعلى", "Move chapter up");
      upBtn.textContent = "⬆️";
      upBtn.disabled = indexInList <= 0;
      upBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveBookOrderInSeries(b.id, -1, siblingList);
      });

      const downBtn = document.createElement("button");
      downBtn.className = "btn btn-icon";
      downBtn.title = L("تحريك الفصل للأسفل", "Move chapter down");
      downBtn.textContent = "⬇️";
      downBtn.disabled = indexInList >= siblingList.length - 1;
      downBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveBookOrderInSeries(b.id, 1, siblingList);
      });

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
    }

    const renameBtn = document.createElement("button");
    renameBtn.className = "btn btn-icon";
    renameBtn.title = L("تغيير اسم الفصل", "Rename chapter");
    renameBtn.textContent = "✏️";
    renameBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renameChapterInline(b);
    });
    actions.appendChild(renameBtn);

    const favBtn = document.createElement("button");
    favBtn.className = `btn btn-icon fav-btn ${b.favorite ? "is-fav" : ""}`;
    favBtn.title = b.favorite ? "إزالة من المفضلة" : "إضافة للمفضلة";
    favBtn.textContent = "⭐";
    favBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await ReaderStorage.updateBookMeta(b.id, { favorite: !b.favorite });
      renderBookshelf();
    });

    const planBtn = document.createElement("button");
    planBtn.className = `btn btn-icon ${st.key === "plan" ? "active-toggle" : ""}`;
    planBtn.title = st.key === "plan" ? "إزالة من أقرأه لاحقاً" : "إضافة لقائمة أقرأه لاحقاً";
    planBtn.textContent = "📌";
    planBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await ReaderStorage.updateBookMeta(b.id, { status: st.key === "plan" ? "" : "plan" });
      renderBookshelf();
    });

    const doneBtn = document.createElement("button");
    doneBtn.className = `btn btn-icon ${st.key === "done" ? "active-toggle" : ""}`;
    doneBtn.title = st.key === "done" ? "تحديد كغير مكتمل" : "تحديد كمكتمل";
    doneBtn.textContent = "✓";
    doneBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const nextStatus = st.key === "done" ? "reading" : "done";
      await ReaderStorage.updateBookMeta(b.id, { status: nextStatus });
      renderBookshelf();
    });

    const catBtn = document.createElement("button");
    catBtn.className = "btn btn-icon";
    catBtn.title = "تحديد التصنيفات";
    catBtn.textContent = "🏷️";
    catBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCategoryModal(b);
    });

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-icon";
    delBtn.title = "حذف من المكتبة";
    delBtn.textContent = "🗑";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSingleBook(b.id, b.title);
    });

    actions.appendChild(favBtn);
    actions.appendChild(planBtn);
    actions.appendChild(doneBtn);
    actions.appendChild(catBtn);
    actions.appendChild(delBtn);

    row.appendChild(cover);
    row.appendChild(info);
    row.appendChild(actions);
    row.addEventListener("click", () => {
      if (!b.folder || b.folder === "كتب فردية") openBookDetails(b);
      else openStoredBook(b.id);
    });
    return row;
  }

  function createFolderBookCard(folderName, filteredBooks, allFolderBooks, seriesMeta) {
    const card = document.createElement("div");
    card.className = "folder-book-card";

    if (seriesMeta?.coverDataUrl) {
      const coverWrap = document.createElement("div");
      coverWrap.className = "book-cover-box";
      const img = document.createElement("img");
      img.src = seriesMeta.coverDataUrl;
      img.alt = folderName;
      coverWrap.appendChild(img);
      card.appendChild(coverWrap);
    } else {
      const collage = document.createElement("div");
      collage.className = "folder-mini-collage";
      const previewBooks = filteredBooks.slice(0, 4);
      for (let i = 0; i < 4; i++) {
        const slot = document.createElement("div");
        slot.className = "mini-book-slot";
        const pb = previewBooks[i];
        if (pb) {
          if (pb.coverDataUrl) {
            const img = document.createElement("img");
            img.src = pb.coverDataUrl;
            img.alt = pb.title;
            slot.appendChild(img);
          } else {
            const fb = document.createElement("div");
            fb.className = "mini-book-fallback";
            fb.textContent = pb.title;
            slot.appendChild(fb);
          }
        }
        collage.appendChild(slot);
      }
      card.appendChild(collage);
    }

    const isSeriesFav = Boolean(seriesMeta?.favorite);
    const doneCount = allFolderBooks.filter((b) => getBookStatus(b).key === "done").length;
    const footer = document.createElement("div");
    footer.className = "folder-book-footer";
    footer.innerHTML = `
      <div class="folder-book-title-row">
        <span class="folder-book-name" title="${T_GENRE(folderName)}">📚 ${T_GENRE(folderName)}</span>
        <div class="btn-pair">
          <button class="btn btn-icon fav-btn folder-fav-btn ${isSeriesFav ? "is-fav" : ""}" title="${L("إضافة السلسلة للمفضلة", "Toggle Favorite")}">⭐</button>
          <button class="btn btn-icon folder-settings-btn" title="${L("إعدادات وتصنيفات السلسلة", "Series Settings")}">⚙️</button>
          <button class="btn btn-icon folder-delete-btn" title="${L("حذف السلسلة", "Delete Series")}">🗑</button>
        </div>
      </div>
      <div class="folder-book-sub">
        <span>${L(`${filteredBooks.length} كتاب (${doneCount} مكتمل)`, `${filteredBooks.length} books (${doneCount} done)`)}</span>
        <span>${seriesMeta?.year ? `📅 ${seriesMeta.year}` : L("اضغط للفتح ▾", "Click to open ▾")}</span>
      </div>
    `;

    footer.querySelector(".folder-fav-btn").addEventListener("click", async (e) => {
      e.stopPropagation();
      const nextFav = !isSeriesFav;
      await ReaderStorage.saveSeriesMeta({ ...(seriesMeta || { folderName }), folderName, favorite: nextFav });
      renderBookshelf();
    });
    footer.querySelector(".folder-settings-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openFolderCategoryModal(folderName, allFolderBooks);
    });
    footer.querySelector(".folder-delete-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSeries(folderName, allFolderBooks);
    });

    card.appendChild(footer);
    card.addEventListener("click", () => {
      state.activeFolder = folderName;
      renderBookshelf();
    });
    return card;
  }

  async function renderBookshelf() {
    const [allBooks, seriesMetaMap] = await Promise.all([
      ReaderStorage.getAllBooks(),
      ReaderStorage.getAllSeriesMeta(),
    ]);
    els.bookshelfSection.hidden = allBooks.length === 0;
    els.continueBanner.hidden = true;
    els.folderPills.innerHTML = "";
    els.foldersContainer.innerHTML = "";
    if (!allBooks.length) return;

    // Render Continue Reading Banner for most recently opened book
    const recent = allBooks.find((b) => getBookStatus(b).key === "reading") || allBooks[0];
    if (recent) {
      const pct = recent.totalPages > 1 ? Math.round(((recent.lastPage || 0) / (recent.totalPages - 1)) * 100) : 100;
      els.continueBanner.innerHTML = `
        <div class="continue-left">
          <div class="continue-cover">${recent.coverDataUrl ? `<img src="${recent.coverDataUrl}" alt="">` : ""}</div>
          <div class="continue-info">
            <span class="continue-tag">${L("▶ متابعة القراءة", "▶ Continue Reading")}</span>
            <span class="continue-title">${recent.title}</span>
            <span class="continue-sub">📚 ${T_GENRE(recent.folder || "كتب فردية")} • ${L(`صفحة ${(recent.lastPage || 0) + 1} من ${recent.totalPages || "?"}`, `Page ${(recent.lastPage || 0) + 1} of ${recent.totalPages || "?"}`)} (${pct}%)</span>
          </div>
        </div>
        <button class="btn btn-primary" id="continueReadBtn">${L("متابعة ➔", "Resume ➔")}</button>
      `;
      els.continueBanner.querySelector("#continueReadBtn").addEventListener("click", () => openStoredBook(recent.id));
      els.continueBanner.hidden = false;
    }

    updateSortUI();

    const folderMap = new Map();
    const catCountMap = new Map();
    let uncategorizedCount = 0;

    for (const b of allBooks) {
      const folder = b.folder || "كتب فردية";
      if (!folderMap.has(folder)) folderMap.set(folder, []);
      folderMap.get(folder).push(b);

      if (!b.categories || !b.categories.length) {
        uncategorizedCount++;
      } else {
        for (const c of b.categories) {
          catCountMap.set(c, (catCountMap.get(c) || 0) + 1);
        }
      }
    }

    // Category Pills Bar (replaces folder names with categories)
    const addCatPill = (key, label, count) => {
      const btn = document.createElement("button");
      btn.className = `folder-pill ${state.activeCategoryFilter === key ? "active" : ""}`;
      btn.textContent = `${label} (${count})`;
      btn.addEventListener("click", () => {
        state.activeCategoryFilter = key;
        renderBookshelf();
      });
      els.folderPills.appendChild(btn);
    };

    addCatPill("ALL", L("الكل", "All"), allBooks.length);
    const favCount = allBooks.filter((b) => b.favorite || seriesMetaMap.get(b.folder || "كتب فردية")?.favorite).length;
    if (favCount > 0) addCatPill("FAV", L("⭐ المفضلة", "⭐ Favorites"), favCount);
    const planCount = allBooks.filter((b) => b.status === "plan").length;
    if (planCount > 0) addCatPill("PLAN", L("📌 أقرأه لاحقاً", "📌 Plan to Read"), planCount);
    for (const [catName, count] of Array.from(catCountMap.entries()).sort((a, b) => naturalCollator.compare(a[0], b[0]))) {
      addCatPill(catName, `🏷️ ${T_GENRE(catName)}`, count);
    }
    if (uncategorizedCount > 0) {
      addCatPill("NONE", L("بدون تصنيف", "Uncategorized"), uncategorizedCount);
    }

    const q = state.libraryQuery.trim().toLowerCase();
    const scope = state.librarySearchScope;
    const catFilter = state.activeCategoryFilter;

    const filterBook = (b) => {
      if (catFilter === "FAV" && !b.favorite && !seriesMetaMap.get(b.folder || "كتب فردية")?.favorite) return false;
      if (catFilter === "PLAN" && b.status !== "plan") return false;
      if (catFilter === "NONE" && b.categories && b.categories.length > 0) return false;
      if (!["ALL", "NONE", "FAV", "PLAN"].includes(catFilter) && !(b.categories || []).includes(catFilter)) return false;

      if (!q) return true;
      const inTitle = (b.title || "").toLowerCase().includes(q);
      const inFolder = (b.folder || "كتب فردية").toLowerCase().includes(q);
      const inCats = (b.categories || []).some((c) => c.toLowerCase().includes(q));
      if (scope === "book") return inTitle;
      if (scope === "folder") return inFolder;
      if (scope === "category") return inCats;
      return inTitle || inFolder || inCats;
    };

    // If sorting by category, group books by primary category!
    if (state.sortBy === "category") {
      const baseList =
        state.activeFolder === "ALL" ? allBooks : folderMap.get(state.activeFolder) || [];
      const filtered = baseList.filter(filterBook);
      const catGroups = new Map();
      for (const b of filtered) {
        const cats = b.categories && b.categories.length ? b.categories : ["بدون تصنيف"];
        for (const c of cats) {
          if (!catGroups.has(c)) catGroups.set(c, []);
          catGroups.get(c).push(b);
        }
      }
      const sortedCatNames = Array.from(catGroups.keys()).sort((a, b) => {
        if (a === "بدون تصنيف") return 1;
        if (b === "بدون تصنيف") return -1;
        return naturalCollator.compare(a, b) * (state.sortOrder === "desc" ? -1 : 1);
      });

      for (const catName of sortedCatNames) {
        const booksInCat = catGroups.get(catName).sort(compareBooks);
        const group = document.createElement("div");
        group.className = "folder-group";
        const header = document.createElement("div");
        header.className = "folder-group-header";
        header.innerHTML = `
          <div class="folder-group-title">🏷️ ${catName}</div>
          <div class="folder-meta-right">
            <span class="folder-count">${booksInCat.length} كتاب</span>
            <span class="folder-chevron">▾</span>
          </div>
        `;
        header.addEventListener("click", () => group.classList.toggle("collapsed"));
        group.appendChild(header);

        const stacked = document.createElement("div");
        stacked.className = "books-stacked-list";
        booksInCat.forEach((b, idx) => stacked.appendChild(createBookRow(b, booksInCat, idx)));
        group.appendChild(stacked);
        els.foldersContainer.appendChild(group);
      }
      return;
    }

    // Show Folder Book Cards when viewing ALL folders (and either no filter, or searching specifically for folders)
    if (state.activeFolder === "ALL" && ((catFilter === "ALL" && !q) || (q && scope === "folder"))) {
      const folderGrid = document.createElement("div");
      folderGrid.className = "folder-books-grid";
      for (const [folderName, list] of folderMap.entries()) {
        if (q && scope === "folder" && !folderName.toLowerCase().includes(q)) continue;
        const filtered = list.filter(filterBook).sort(compareBooks);
        if (!filtered.length) continue;
        folderGrid.appendChild(createFolderBookCard(folderName, filtered, list, seriesMetaMap.get(folderName)));
      }
      els.foldersContainer.appendChild(folderGrid);
      return;
    }

    const visibleFolders =
      state.activeFolder === "ALL"
        ? Array.from(folderMap.entries())
        : [[state.activeFolder, folderMap.get(state.activeFolder) || []]];

    for (const [folderName, list] of visibleFolders) {
      const filtered = list.filter(filterBook).sort(compareBooks);
      if (!filtered.length) continue;

      const group = document.createElement("div");
      group.className = "folder-group";
      const header = document.createElement("div");
      header.className = "folder-group-header";
      const meta = seriesMetaMap.get(folderName);
      const hasLinkedFolder = Boolean(meta?.folderPath);
      const hasCustomOrder = list.some((b) => typeof b.customOrder === "number");
      header.innerHTML = `
        <div class="folder-group-title">
          ${state.activeFolder !== "ALL" ? `<button class="btn folder-back-btn">${L("→ رجوع للسلاسل", "← Back to Series")}</button>` : ""}
          <span>📚 ${T_GENRE(folderName)}</span>
          ${hasLinkedFolder ? `<span class="watched-folder-badge" title="${meta.folderPath}">🔄 ${L("مجلد متزامن تلقائياً", "Auto-Synced Folder")}</span>` : ""}
        </div>
        <div class="folder-meta-right">
          ${hasLinkedFolder ? `<button class="btn folder-sync-now-btn" title="${L("فحص المجلد الآن لاكتشاف أي فصول جديدة", "Scan folder now for new chapters")}">${L("🔄 تحديث المجلد", "🔄 Sync Folder")}</button>` : ""}
          ${hasCustomOrder ? `<button class="btn folder-reset-order-btn" title="${L("إعادة الترتيب التلقائي حسب الاسم", "Reset to automatic name order")}">${L("🔢 ترتيب تلقائي", "🔢 Auto Order")}</button>` : ""}
          <button class="btn folder-add-vol-btn" title="${L("إضافة جزء جديد لهذه السلسلة", "Add Volume")}">${L("➕ إضافة جزء", "➕ Add Volume")}</button>
          <button class="btn folder-settings-btn" title="${L("تحديد تصنيفات كتب هذه السلسلة", "Series Settings")}">${L("⚙️ إعدادات السلسلة", "⚙️ Series Settings")}</button>
          <button class="btn folder-delete-btn" title="${L("حذف السلسلة بالكامل", "Delete Series")}" style="color:#dc2626">${L("🗑 حذف السلسلة", "🗑 Delete Series")}</button>
          <span class="folder-count">${L(`${filtered.length} كتاب`, `${filtered.length} books`)}</span>
        </div>
      `;
      const backBtn = header.querySelector(".folder-back-btn");
      if (backBtn) {
        backBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.activeFolder = "ALL";
          renderBookshelf();
        });
      }
      const syncBtn = header.querySelector(".folder-sync-now-btn");
      if (syncBtn) {
        syncBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          syncBtn.disabled = true;
          await autoSyncWatchedFolders(true);
          syncBtn.disabled = false;
        });
      }
      const resetOrderBtn = header.querySelector(".folder-reset-order-btn");
      if (resetOrderBtn) {
        resetOrderBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          await Promise.all(list.map((b) => ReaderStorage.updateBookMeta(b.id, { customOrder: null })));
          await renderBookshelf();
        });
      }
      header.querySelector(".folder-add-vol-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        state.addingToSeriesName = folderName;
        els.addToSeriesInput.click();
      });
      header.querySelector(".folder-settings-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openFolderCategoryModal(folderName, list);
      });
      header.querySelector(".folder-delete-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        deleteSeries(folderName, list);
      });
      group.appendChild(header);

      if (meta && (meta.author || meta.year || meta.publisher)) {
        const pills = document.createElement("div");
        pills.className = "series-meta-pills";
        if (meta.author) pills.innerHTML += `<span class="series-meta-pill">${L("✍️ الكاتب:", "✍️ Author:")} <strong>${meta.author}</strong></span>`;
        if (meta.year) pills.innerHTML += `<span class="series-meta-pill">${L("📅 سنة الإصدار:", "📅 Year:")} <strong>${meta.year}</strong></span>`;
        if (meta.publisher) pills.innerHTML += `<span class="series-meta-pill">${L("🏢 دار النشر:", "🏢 Publisher:")} <strong>${meta.publisher}</strong></span>`;
        group.appendChild(pills);
      }
      if (meta?.synopsis) {
        const syn = document.createElement("div");
        syn.className = "series-synopsis-box";
        syn.textContent = meta.synopsis;
        group.appendChild(syn);
      }

      // Books stacked cleanly under each other!
      const stacked = document.createElement("div");
      stacked.className = "books-stacked-list";
      for (let i = 0; i < filtered.length; i++) {
        stacked.appendChild(createBookRow(filtered[i], filtered, i));
      }
      group.appendChild(stacked);
      els.foldersContainer.appendChild(group);
    }
  }

  /* Category & Series Settings Modal Logic */
  function mapRawGenresToApp(rawList, kind) {
    const lnMap = {
      isekai: "إيسيكاي (Isekai)",
      shounen: "شونين (Shounen)",
      shoujo: "شوجو (Shoujo)",
      seinen: "سينين (Seinen)",
      romance: "رومانسي (Romance)",
      action: "أكشن ومغامرات (Action)",
      adventure: "أكشن ومغامرات (Action)",
      harem: "حريم (Harem)",
      "slice of life": "شريحة من الحياة (Slice of Life)",
      school: "مدرسي (School Life)",
      comedy: "كوميدي (Comedy)",
      supernatural: "خارق للطبيعة (Supernatural)",
      fantasy: "سحر وعوالم خيالية (Magic)",
      magic: "سحر وعوالم خيالية (Magic)",
      reincarnation: "تجسيد وتناسخ (Reincarnation)",
      "video games": "ألعاب وواقع افتراضي (LitRPG / VRMMO)",
      "martial arts": "فنون قتالية وزراعة (Xianxia / Martial Arts)",
      drama: "درامي ونفسي (Psychological)",
      psychological: "درامي ونفسي (Psychological)",
      horror: "رعب وبقاء (Dark / Survival)",
      survival: "رعب وبقاء (Dark / Survival)",
      mecha: "ميكا (Mecha)",
      mystery: "غموض وتحقيق (Mystery)",
      historical: "تاريخي (Historical)",
    };
    const bookMap = {
      fiction: "روايات وأدب",
      literature: "روايات وأدب",
      "science fiction": "خيال علمي",
      "sci-fi": "خيال علمي",
      fantasy: "فانتازيا",
      mystery: "غموض وإثارة",
      thriller: "غموض وإثارة",
      horror: "رعب",
      history: "تاريخ وسير ذاتية",
      biography: "تاريخ وسير ذاتية",
      science: "علوم وتقنية",
      technology: "علوم وتقنية",
      computers: "برمجة وحاسوب",
      programming: "برمجة وحاسوب",
      "self-help": "تطوير ذات وعلم نفس",
      psychology: "تطوير ذات وعلم نفس",
      philosophy: "فلسفة وفكر",
      religion: "دين وإسلاميات",
      business: "اقتصاد وأعمال",
      economics: "اقتصاد وأعمال",
      education: "تعليمي وأكاديمي",
      comics: "مانجا وكوميكس",
      manga: "مانجا وكوميكس",
      poetry: "شعر ومسرح",
      drama: "شعر ومسرح",
      art: "فنون وتصميم",
      travel: "سفر وجغرافيا",
    };

    const mapped = new Set();
    const isLnOrManga = kind === "ln" || kind === "manga";
    const primaryMap = isLnOrManga ? lnMap : bookMap;
    const secondaryMap = isLnOrManga ? bookMap : lnMap;
    if (kind === "manga") mapped.add("مانجا وكوميكس");

    for (const raw of rawList || []) {
      const lower = raw.toLowerCase();
      let matched = false;
      for (const [k, v] of Object.entries(primaryMap)) {
        if (lower.includes(k)) { mapped.add(v); matched = true; }
      }
      if (!matched) {
        for (const [k, v] of Object.entries(secondaryMap)) {
          if (lower.includes(k)) { mapped.add(v); matched = true; }
        }
      }
    }
    return Array.from(mapped);
  }

  function openBookDetails(b) {
    state.previewBookRecord = b;
    els.bdTitle.textContent = b.title;
    els.bdAuthor.textContent = b.author || L("غير محدد", "Unknown");
    els.bdYear.textContent = b.year || L("غير محدد", "Unknown");
    els.bdPublisher.textContent = b.publisher || L("غير محدد", "Unknown");
    els.bdPages.textContent = L(
      `${b.totalPages || "?"} (وصلت لصفحة ${(b.lastPage || 0) + 1})`,
      `${b.totalPages || "?"} (at page ${(b.lastPage || 0) + 1})`
    );
    els.bdSynopsis.textContent = b.synopsis || L("لا توجد نبذة مضافة لهذا الكتاب بعد.", "No synopsis added yet.");

    els.bdCoverBox.innerHTML = b.coverDataUrl
      ? `<img src="${b.coverDataUrl}" alt="${b.title}">`
      : `<span>${b.title}</span>`;

    els.bdCats.innerHTML = (b.categories || []).length
      ? b.categories.map((c) => `<span class="book-cat-badge">${T_GENRE(c)}</span>`).join("")
      : `<span class="book-card-meta">${L("بدون تصنيفات", "No genres")}</span>`;

    els.startReadingBtn.textContent = (b.lastPage || 0) > 0
      ? L("📖 متابعة القراءة", "📖 Continue Reading")
      : L("📖 ابدأ القراءة", "📖 Start Reading");
    els.bookDetailsModal.hidden = false;
  }

  async function openCategoryModal(bookRecord) {
    state.editingCatBookId = bookRecord.id;
    state.editingCatFolderName = "";
    state.editingQueryName = bookRecord.title || bookRecord.fileName;
    state.editingIsArabic = /[\u0600-\u06FF]/.test((bookRecord.title || "") + " " + (bookRecord.fileName || ""));
    state.editingCatFolderBooks = [];
    state.editingCategories = new Set(bookRecord.categories || []);
    els.seriesCustomFields.hidden = false;
    els.seriesCoverRow.hidden = true;
    els.moveSeriesRow.hidden = false;

    const allBooks = await ReaderStorage.getAllBooks();
    const folders = Array.from(new Set(["كتب فردية", ...allBooks.map((b) => b.folder || "كتب فردية")]));
    els.bookSeriesSelect.innerHTML = "";
    for (const f of folders) {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      els.bookSeriesSelect.appendChild(opt);
    }
    els.bookSeriesSelect.value = bookRecord.folder || "كتب فردية";

    els.editTitleLabel.textContent = L("✏️ عنوان الكتاب", "✏️ Book Title");
    els.editTitleInput.value = bookRecord.title || "";
    els.seriesAuthorInput.value = bookRecord.author || "";
    els.seriesYearInput.value = bookRecord.year || "";
    els.seriesPublisherInput.value = bookRecord.publisher || "";
    els.seriesSynopsisInput.value = bookRecord.synopsis || "";
    els.fetchStatusLabel.textContent = "";
    els.catModalTitle.textContent = L(`تصنيفات وبيانات: ${bookRecord.title}`, `Info & Genres: ${bookRecord.title}`);
    els.catSearchInput.value = "";
    renderCategoryModalChips();
    els.categoryModal.hidden = false;
  }

  async function openFolderCategoryModal(folderName, booksInFolder) {
    state.editingCatBookId = "";
    state.editingCatFolderName = folderName;
    state.editingQueryName = folderName;
    state.editingIsArabic = booksInFolder.some((b) => /[\u0600-\u06FF]/.test((b.title || "") + " " + (b.fileName || "")));
    state.editingCatFolderBooks = booksInFolder.map((b) => b.id);
    const firstCats = booksInFolder[0]?.categories || [];
    const common = firstCats.filter((c) => booksInFolder.every((b) => (b.categories || []).includes(c)));
    state.editingCategories = new Set(common);

    const metaMap = await ReaderStorage.getAllSeriesMeta();
    const meta = metaMap.get(folderName) || {};
    state.editingSeriesCover = meta.coverDataUrl || null;
    els.seriesAuthorInput.value = meta.author || "";
    els.seriesYearInput.value = meta.year || "";
    els.seriesPublisherInput.value = meta.publisher || "";
    els.seriesSynopsisInput.value = meta.synopsis || "";
    els.clearSeriesCoverBtn.hidden = !state.editingSeriesCover;
    els.seriesCoverRow.hidden = false;
    els.moveSeriesRow.hidden = true;
    els.seriesCustomFields.hidden = false;
    els.editTitleLabel.textContent = L("✏️ اسم السلسلة", "✏️ Series Name");
    els.editTitleInput.value = folderName;
    els.fetchStatusLabel.textContent = "";

    els.catModalTitle.textContent = L(
      `⚙️ إعدادات سلسلة: ${folderName} (${booksInFolder.length} كتاب)`,
      `⚙️ Series Settings: ${folderName} (${booksInFolder.length} books)`
    );
    els.catSearchInput.value = "";
    renderCategoryModalChips();
    els.categoryModal.hidden = false;
  }

  function renderCategoryModalChips() {
    const q = els.catSearchInput.value.trim().toLowerCase();
    els.catSectionsContainer.innerHTML = "";

    const sections = [
      { title: L("📚 تصنيفات الكتب العادية (Regular Books)", "📚 Regular Book Genres"), items: REGULAR_GENRES },
      { title: L("✨ تصنيفات اللايت نوفل (Light Novels)", "✨ Light Novel Genres"), items: LIGHT_NOVEL_GENRES },
    ];
    if (state.customGenres.length) {
      sections.push({ title: L("🏷️ تصنيفات مخصصة", "🏷️ Custom Genres"), items: state.customGenres });
    }

    for (const sec of sections) {
      const matched = q ? sec.items.filter((x) => x.toLowerCase().includes(q) || T_GENRE(x).toLowerCase().includes(q)) : sec.items;
      if (!matched.length) continue;

      const wrap = document.createElement("div");
      const h = document.createElement("div");
      h.className = "cat-group-title";
      h.textContent = sec.title;
      wrap.appendChild(h);

      const grid = document.createElement("div");
      grid.className = "cat-chips-grid";
      for (const name of matched) {
        const chip = document.createElement("button");
        chip.className = `cat-chip ${state.editingCategories.has(name) ? "selected" : ""}`;
        chip.textContent = T_GENRE(name);
        chip.addEventListener("click", () => {
          if (state.editingCategories.has(name)) state.editingCategories.delete(name);
          else state.editingCategories.add(name);
          chip.classList.toggle("selected");
        });
        grid.appendChild(chip);
      }
      wrap.appendChild(grid);
      els.catSectionsContainer.appendChild(wrap);
    }
  }

  function showLibrary() {
    closeAllDrawers();
    els.typoPanel.hidden = true;
    els.selectionPopover.hidden = true;
    if (state.book) {
      state.book.cleanup();
      state.book = null;
    }
    state.bookId = "";
    state.nextVolumeRecord = null;
    state.prevVolumeRecord = null;
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.hidden = true;
    state.focusMode = false;
    stopTts();
    window.ShimiPlatform?.setKeepScreenOn(false);
    document.body.classList.remove("has-book", "has-thumbs", "focus-mode", "focus-reveal");
    els.focusModeBtn.classList.remove("active-toggle");
    els.focusModeBtn.hidden = true;
    els.zoomControls.hidden = true;
    els.magnifierBtn.hidden = true;
    els.magnifierLens.hidden = true;
    state.magnifierOn = false;
    document.body.classList.remove("magnifier-active");
    els.magnifierBtn.classList.remove("active-toggle");
    els.pdfCropBtn.hidden = true;
    els.exportPageBtn.hidden = true;
    els.blankPagesBtn.hidden = true;
    els.blankPagesToast.hidden = true;
    els.ttsBtn.hidden = true;
    els.ttsPanel.hidden = true;
    els.nextVolumeBanner.hidden = true;
    els.translateToast.hidden = true;
    els.thumbsStrip.hidden = true;
    state.thumbsOpen = false;
    els.scrollViewport.hidden = true;
    els.flipViewport.hidden = true;
    els.libraryScreen.hidden = false;
    els.libraryBtn.hidden = true;
    els.pageBadge.hidden = true;
    els.bottomBar.hidden = true;
    els.typoBtn.hidden = true;
    els.flipOptions.hidden = true;
    els.tocBtn.disabled = true;
    els.searchBtn.disabled = true;
    els.bookmarkPageBtn.disabled = true;
    els.notesBtn.disabled = true;
    els.bookTitle.textContent = L("المكتبة", "Library");
    renderBookshelf();
  }

  async function openNewFile(file) {
    if (!file) return;
    els.loadingText.textContent = L(`جاري فتح "${file.name}"...`, `Opening "${file.name}"...`);
    els.loadingOverlay.hidden = false;
    try {
      const buffer = await file.arrayBuffer();
      const id = `${file.name}_${file.size}`;
      const existing = await ReaderStorage.getBook(id);
      const book = await BookEngine.loadBuffer(buffer, file.name);
      const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

      await ReaderStorage.saveBook({
        id,
        fileName: file.name,
        title: book.title,
        type: book.type,
        folder: existing?.folder || "كتب فردية",
        categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
        author: existing?.author || book.author || "",
        year: existing?.year || book.year || "",
        publisher: existing?.publisher || book.publisher || "",
        synopsis: existing?.synopsis || book.synopsis || "",
        buffer,
        coverDataUrl,
        totalPages: book.totalPages,
        lastPage: existing?.lastPage || 0,
        lastOpened: Date.now(),
      });

      await activateBook(book, id, existing?.lastPage || 0);
    } catch (err) {
      console.error(err);
      alert(err.message || "حدث خطأ أثناء فتح الكتاب.");
    } finally {
      els.loadingOverlay.hidden = true;
    }
  }

  async function importFolderFiles(fileList) {
    const supported = Array.from(fileList || []).filter((f) => {
      const n = f.name.toLowerCase();
      return n.endsWith(".pdf") || n.endsWith(".epub") || n.endsWith(".cbr") || n.endsWith(".cbz");
    });
    if (!supported.length) {
      alert("لم يتم العثور على ملفات PDF أو EPUB أو CBR/CBZ داخل السلسلة المحددة.");
      return;
    }

    els.loadingOverlay.hidden = false;
    let imported = 0;
    for (let i = 0; i < supported.length; i++) {
      const file = supported[i];
      els.loadingText.textContent = `جاري استيراد (${i + 1} / ${supported.length}): ${file.name}`;
      try {
        const buffer = await file.arrayBuffer();
        const rel = file.webkitRelativePath || "";
        const parts = rel.split("/").filter(Boolean);
        const folderName = parts.length > 1 ? parts.slice(0, -1).join(" / ") : "سلسلة مستوردة";
        const id = `${folderName}_${file.name}_${file.size}`;
        const existing = await ReaderStorage.getBook(id);
        const book = await BookEngine.loadBuffer(buffer, file.name);
        const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

        await ReaderStorage.saveBook({
          id,
          fileName: file.name,
          title: book.title,
          type: book.type,
          folder: folderName,
          categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
          author: existing?.author || book.author || "",
          year: existing?.year || book.year || "",
          publisher: existing?.publisher || book.publisher || "",
          synopsis: existing?.synopsis || book.synopsis || "",
          buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: existing?.lastPage || 0,
          lastOpened: existing?.lastOpened || Date.now(),
        });
        book.cleanup();
        imported++;
      } catch (err) {
        console.warn("Skipped file:", file.name, err);
      }
    }

    els.loadingOverlay.hidden = true;
    state.activeFolder = "ALL";
    await renderBookshelf();
    if (imported > 0) {
      els.loadingText.textContent = `تم استيراد ${imported} كتاب بنجاح`;
    }
  }

  async function openStoredBook(id) {
    els.loadingText.textContent = L("جاري تحميل الكتاب من المكتبة...", "Loading book from library...");
    els.loadingOverlay.hidden = false;
    try {
      const record = await ReaderStorage.getBook(id);
      if (!record) return;
      const book = await BookEngine.loadBuffer(record.buffer, record.fileName);
      await ReaderStorage.updateBookMeta(id, { lastOpened: Date.now() });
      await activateBook(book, id, record.lastPage || 0);
    } catch (err) {
      console.error(err);
      alert(L("تعذر فتح الكتاب المحفوظ.", "Failed to open saved book."));
    } finally {
      els.loadingOverlay.hidden = true;
    }
  }

  async function activateBook(book, id, startPage) {
    if (state.book) state.book.cleanup();
    state.book = book;
    state.bookId = id;
    state.currentPage = startPage;
    state.dirSetting = "auto";
    state.keepBlanks = localStorage.getItem(`reader_keepBlanks_${id}`) === "true";
    els.dirSelect.value = "auto";
    els.blankPagesToast.hidden = true;
    els.blankPagesBtn.hidden = true;
    state.annotations = await ReaderStorage.getAnnotations(id);

    document.body.classList.add("has-book");
    window.ShimiPlatform?.setKeepScreenOn(true);
    els.libraryScreen.hidden = true;
    els.libraryBtn.hidden = false;
    els.pageBadge.hidden = false;
    els.bottomBar.hidden = false;
    els.bookTitle.textContent = book.title;
    els.typoBtn.hidden = book.type !== "epub";
    els.zoomControls.hidden = false;
    els.magnifierBtn.hidden = false;
    state.pdfZoom = 100;
    updateZoomLabel();
    els.pdfCropBtn.hidden = !(book.type === "pdf" || book.isComic);
    els.pdfCropBtn.classList.toggle("active-toggle", state.autoCrop);
    els.exportPageBtn.hidden = !(book.type === "pdf" || book.isComic);
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.hidden = !book.isComic;
    state.panX = 0;
    state.panY = 0;
    els.bookFrame.style.transform = "";
    els.bookFrame.classList.remove("zoom-pannable", "is-panning");
    state.coverOffset = book.isComic
      ? localStorage.getItem(`reader_coverOffset_${id}`) !== "false"
      : localStorage.getItem(`reader_coverOffset_${id}`) === "true";
    els.coverOffsetBtn.hidden = !book.isComic;
    els.coverOffsetBtn.classList.toggle("active-toggle", state.coverOffset);
    els.ttsBtn.hidden = Boolean(book.isComic);
    els.focusModeBtn.hidden = false;
    els.nextVolumeBanner.hidden = true;
    els.searchBtn.disabled = Boolean(book.isComic);
    els.bookmarkPageBtn.disabled = false;
    els.notesBtn.disabled = false;

    if (book.type === "pdf") {
      book.hideBlanks = !state.keepBlanks;
      const blankCount = await book.detectBlankPages();
      if (blankCount > 0) {
        els.blankPagesBtn.hidden = false;
        els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
        if (!state.keepBlanks) {
          els.blankPagesMsg.textContent = L(
            `تم اكتشاف وحذف ${blankCount} صفحة فارغة تلقائياً`,
            `Auto-removed ${blankCount} blank page(s)`
          );
          els.blankPagesToast.hidden = false;
        }
      }
    }

    // Find prev/next volume in same series & restore preferred reading mode per series/book
    state.nextVolumeRecord = null;
    state.prevVolumeRecord = null;
    const allBooks = await ReaderStorage.getAllBooks();
    const curRec = allBooks.find((x) => x.id === id);
    state.activeBookFolder = curRec?.folder && curRec.folder !== "كتب فردية" ? curRec.folder : "";
    const modeKey = state.activeBookFolder ? `reader_mode_s_${state.activeBookFolder}` : `reader_mode_b_${id}`;
    let preferredMode = localStorage.getItem(modeKey) || state.mode;
    if (preferredMode === "webtoon" && !book.isComic) preferredMode = "scroll";

    if (curRec?.folder) {
      const siblings = allBooks
        .filter((x) => (x.folder || "") === curRec.folder)
        .sort(compareSiblingsByOrder);
      const idx = siblings.findIndex((x) => x.id === id);
      if (idx > 0) state.prevVolumeRecord = siblings[idx - 1];
      if (idx !== -1 && idx + 1 < siblings.length) {
        state.nextVolumeRecord = siblings[idx + 1];
      }
    }

    buildToc();
    renderNotesList();
    setMode(preferredMode, true);

    if (book.type === "epub") {
      if ((book.blankCount || 0) > 0) {
        els.blankPagesBtn.hidden = false;
        els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
        if (!state.keepBlanks) {
          els.blankPagesMsg.textContent = L(
            `تم اكتشاف وحذف ${book.blankCount} صفحة فارغة تلقائياً`,
            `Auto-removed ${book.blankCount} blank page(s)`
          );
          els.blankPagesToast.hidden = false;
        }
      }
      ReaderStorage.updateBookMeta(id, { totalPages: book.totalPages });
    }
  }

  /* =========================================================
     INDICATORS, TOC, BOOKMARKS & NOTES
     ========================================================= */
  function updatePageIndicators() {
    if (!state.book) return;
    const total = state.book.totalPages;
    const current = Math.min(Math.max(0, state.currentPage), total - 1);
    state.currentPage = current;

    els.pageInput.value = String(current + 1);
    els.pageInput.max = String(total);
    els.totalPagesLabel.textContent = String(total);
    els.progressSlider.max = String(total);
    els.progressSlider.value = String(current + 1);

    const pct = total <= 1 ? 100 : Math.round((current / (total - 1)) * 100);
    els.progressPct.textContent = `${pct}%`;

    const isBookmarked = state.annotations.some((a) => a.type === "bookmark" && a.pageIndex === current);
    els.bookmarkPageBtn.classList.toggle("active-toggle", isBookmarked);

    if (state.thumbsOpen) {
      Array.from(els.thumbsStrip.children).forEach((el, idx) => {
        el.classList.toggle("active", idx === current);
      });
    }

    if (state.mode === "flip") {
      const spread = getSpreadIndices(current);
      const dir = getFlipDirection();
      const atStart = spread.base <= 0;
      const atEnd = spread.base + spread.step >= total;
      if (dir === "rtl") {
        els.flipNextBtn.disabled = atStart;
        els.flipPrevBtn.disabled = atEnd;
      } else {
        els.flipPrevBtn.disabled = atStart;
        els.flipNextBtn.disabled = atEnd;
      }
    }

    if (state.bookId) {
      recordPageRead(state.bookId, current);
      const spreadNow = state.mode === "flip" ? getSpreadIndices(current) : null;
      const isAtEnd = current >= total - 1 || (spreadNow && spreadNow.base + spreadNow.step >= total);
      const patch = { lastPage: current, totalPages: total };
      if (isAtEnd) patch.status = "done";
      ReaderStorage.updateBookMeta(state.bookId, patch);

      if (isAtEnd && state.nextVolumeRecord) {
        els.nextVolLabel.textContent = L(
          `انتهيت من هذا الجزء! التالي: ${state.nextVolumeRecord.title}`,
          `Volume finished! Next: ${state.nextVolumeRecord.title}`
        );
        els.nextVolumeBanner.hidden = false;
      } else {
        els.nextVolumeBanner.hidden = true;
      }
    }
  }

  function buildToc() {
    els.tocList.innerHTML = "";
    if (!state.book || !state.book.toc.length) {
      els.tocBtn.disabled = true;
      return;
    }
    els.tocBtn.disabled = false;
    for (const item of state.book.toc) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      li.innerHTML = `<span>${item.title}</span><span class="item-page">${item.pageIndex + 1}</span>`;
      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(item.pageIndex);
      });
      els.tocList.appendChild(li);
    }
  }

  function renderNotesList() {
    els.notesList.innerHTML = "";
    const sorted = [...state.annotations].sort((a, b) => a.pageIndex - b.pageIndex);
    if (!sorted.length) {
      els.notesList.innerHTML = `<li class="drawer-item"><span>${L(
        "لا توجد علامات أو ملاحظات بعد. حدد أي نص للتظليل أو اضغط 🔖 لحفظ الصفحة.",
        "No bookmarks or notes yet. Select text to highlight or click 🔖 to bookmark a page."
      )}</span></li>`;
      return;
    }
    for (const ann of sorted) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      const body = document.createElement("div");
      body.className = "note-body";

      if (ann.type === "bookmark") {
        body.innerHTML = `<span>${L(`🔖 علامة مرجعية — صفحة ${ann.pageIndex + 1}`, `🔖 Bookmark — Page ${ann.pageIndex + 1}`)}</span>`;
      } else {
        const quote = document.createElement("span");
        quote.className = "note-quote";
        quote.textContent = `"${ann.text.slice(0, 120)}${ann.text.length > 120 ? "…" : ""}"`;
        body.appendChild(quote);
        if (ann.note) {
          const comment = document.createElement("span");
          comment.className = "note-comment";
          comment.textContent = ann.note;
          body.appendChild(comment);
        }
      }

      const actions = document.createElement("div");
      actions.className = "btn-pair";
      const pageSpan = document.createElement("span");
      pageSpan.className = "item-page";
      pageSpan.textContent = String(ann.pageIndex + 1);

      const delBtn = document.createElement("button");
      delBtn.className = "btn btn-icon";
      delBtn.textContent = "🗑";
      delBtn.title = "حذف";
      delBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await ReaderStorage.deleteAnnotation(ann.id);
        state.annotations = state.annotations.filter((x) => x.id !== ann.id);
        renderNotesList();
        refreshCurrentView();
      });

      actions.appendChild(pageSpan);
      actions.appendChild(delBtn);
      li.appendChild(body);
      li.appendChild(actions);

      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(ann.pageIndex);
      });
      els.notesList.appendChild(li);
    }
  }

  /* =========================================================
     LAYOUT METRICS
     ========================================================= */
  function computeLayoutMetrics() {
    const rect = els.readerMain.getBoundingClientRect();
    const availW = Math.max(320, rect.width);
    const availH = Math.max(260, rect.height);

    if (state.mode === "webtoon") {
      state.isSpread = false;
      const z = state.pdfZoom / 100;
      state.pageW = Math.min(Math.floor(availW - 20), Math.round(780 * z));
      state.pageH = Math.floor(availH - 20);
    } else if (state.mode === "scroll") {
      state.isSpread = false;
      const z = state.book?.type === "pdf" || state.book?.isComic ? state.pdfZoom / 100 : 1;
      state.pageH = Math.floor((availH - 28) * z);
      state.pageW = Math.min(Math.floor((availW - 28) * z), Math.round(state.pageH * 0.78), Math.round(860 * z));
    } else {
      if (state.spreadPref === "single") state.isSpread = false;
      else if (state.spreadPref === "double") state.isSpread = availW >= 620;
      else state.isSpread = availW >= 880;

      if (state.isSpread) {
        const maxPerPageW = Math.floor((availW - 144) / 2);
        const maxPerPageH = Math.floor(availH - 40);
        state.pageH = maxPerPageH;
        state.pageW = Math.min(maxPerPageW, Math.round(maxPerPageH * 0.74), 600);
      } else {
        state.pageH = Math.floor(availH - 36);
        state.pageW = Math.min(Math.floor(availW - 104), Math.round(state.pageH * 0.74), 600);
      }
    }

    if (state.book?.type === "epub") {
      const prevTotal = state.book.totalPages || 1;
      const ratio = state.currentPage / Math.max(1, prevTotal - 1);
      state.book.paginate(state.pageW, state.pageH, getRenderOpts());
      if (prevTotal > 1 && state.book.totalPages > 1) {
        state.currentPage = Math.min(state.book.totalPages - 1, Math.max(0, Math.round(ratio * (state.book.totalPages - 1))));
      }
      buildToc();
    }
  }

  /* =========================================================
     MODE 1: SINGLE-PAGE SCROLL MODE
     ========================================================= */
  function renderScrollMode() {
    const isWebtoon = state.mode === "webtoon";
    els.flipViewport.hidden = true;
    els.scrollViewport.hidden = false;
    els.scrollViewport.classList.toggle("webtoon-mode", isWebtoon);

    if (state.scrollObserver) {
      state.scrollObserver.disconnect();
      state.scrollObserver = null;
    }
    state.renderedScrollPages.clear();
    els.scrollViewport.innerHTML = "";

    const frag = document.createDocumentFragment();
    for (let i = 0; i < state.book.totalPages; i++) {
      const slot = document.createElement("div");
      slot.className = "scroll-page-slot";
      slot.dataset.page = String(i);

      const card = document.createElement("div");
      card.className = "page-card";
      card.style.width = `${state.pageW}px`;
      if (!isWebtoon) card.style.height = `${state.pageH}px`;
      slot.appendChild(card);
      frag.appendChild(slot);
    }
    els.scrollViewport.appendChild(frag);

    const obsThreshold = isWebtoon ? 0.15 : 0.55;
    state.scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= obsThreshold) {
            const idx = parseInt(entry.target.dataset.page, 10);
            state.currentPage = idx;
            updatePageIndicators();
            ensureScrollWindowRendered(idx);
          }
        }
      },
      { root: els.scrollViewport, threshold: obsThreshold }
    );

    for (const child of els.scrollViewport.children) state.scrollObserver.observe(child);

    jumpScrollTo(state.currentPage, false);
    ensureScrollWindowRendered(state.currentPage);
    updatePageIndicators();
  }

  function ensureScrollWindowRendered(centerIdx) {
    if (!state.book) return;
    const isWebtoon = state.mode === "webtoon";
    const backBuf = isWebtoon ? 3 : 2;
    const fwdBuf = isWebtoon ? 5 : 2;
    const keepDist = isWebtoon ? 10 : 6;
    const minIdx = Math.max(0, centerIdx - backBuf);
    const maxIdx = Math.min(state.book.totalPages - 1, centerIdx + fwdBuf);

    for (const renderedIdx of Array.from(state.renderedScrollPages)) {
      if (renderedIdx < centerIdx - keepDist || renderedIdx > centerIdx + keepDist) {
        const slot = els.scrollViewport.children[renderedIdx];
        if (slot?.firstElementChild) slot.firstElementChild.innerHTML = "";
        state.renderedScrollPages.delete(renderedIdx);
      }
    }

    const opts = getRenderOpts();
    for (let i = minIdx; i <= maxIdx; i++) {
      if (state.renderedScrollPages.has(i)) continue;
      state.renderedScrollPages.add(i);
      const slot = els.scrollViewport.children[i];
      if (slot?.firstElementChild) state.book.renderPage(i, slot.firstElementChild, opts);
    }
  }

  function jumpScrollTo(pageIndex, smooth = true) {
    const target = els.scrollViewport.children[pageIndex];
    if (target) target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }

  /* =========================================================
     MODE 2: REALISTIC 3D BOOK FLIP + INTERACTIVE DRAG
     ========================================================= */
  function getWideSlotWidth() {
    const availW = Math.max(320, els.readerMain.getBoundingClientRect().width);
    const ideal = state.isSpread ? state.pageW * 2 : Math.floor(state.pageH * 1.48);
    return Math.max(state.pageW, Math.min(Math.floor(availW - 120), ideal));
  }

  function computeSpreadPartitions(upToIndex) {
    const total = state.book?.totalPages || 0;
    const target = Math.min(Math.max(0, upToIndex), Math.max(0, total - 1));
    const parts = [];
    let i = 0;
    while (i < total) {
      let step = 1;
      let isWide = Boolean(state.book?.isWidePage?.(i));
      if (!state.isSpread) {
        step = 1;
      } else if (state.coverOffset && i === 0) {
        step = 1;
      } else if (isWide) {
        step = 1;
      } else if (i + 1 < total && !state.book?.isWidePage?.(i + 1)) {
        step = 2;
      } else {
        step = 1;
      }
      parts.push({ base: i, step, isWide });
      if (i + step > target) break;
      i += step;
    }
    return parts;
  }

  function getSpreadIndices(pageIndex) {
    const dir = getFlipDirection();
    const total = state.book?.totalPages || 0;
    const clamped = Math.min(Math.max(0, pageIndex), Math.max(0, total - 1));

    if (!state.isSpread) {
      const isWide = Boolean(state.book?.isWidePage?.(clamped));
      return { left: -1, right: clamped, base: clamped, step: 1, solo: true, isWide };
    }

    if (state.book?.isComic) {
      const parts = computeSpreadPartitions(clamped);
      const cur = parts[parts.length - 1] || { base: clamped, step: 1, isWide: false };
      if (cur.step === 1) {
        return { left: -1, right: cur.base, base: cur.base, step: 1, solo: true, isWide: cur.isWide };
      }
      return dir === "rtl"
        ? { left: cur.base + 1, right: cur.base, base: cur.base, step: 2, solo: false, isWide: false }
        : { left: cur.base, right: cur.base + 1, base: cur.base, step: 2, solo: false, isWide: false };
    }

    if (state.coverOffset && clamped === 0) {
      return { left: -1, right: 0, base: 0, step: 1, solo: true, isWide: false };
    }
    const base = state.coverOffset
      ? (clamped % 2 === 1 ? clamped : Math.max(1, clamped - 1))
      : Math.floor(clamped / 2) * 2;
    if (base + 1 >= total) {
      return { left: -1, right: base, base, step: 1, solo: true, isWide: false };
    }
    return dir === "rtl"
      ? { left: base + 1, right: base, base, step: 2, solo: false, isWide: false }
      : { left: base, right: base + 1, base, step: 2, solo: false, isWide: false };
  }

  function getNextSpreadBase(pageIndex, deltaDirection) {
    const total = state.book?.totalPages || 0;
    if (!total) return -1;
    const cur = getSpreadIndices(pageIndex);
    if (deltaDirection > 0) {
      const next = cur.base + cur.step;
      return next < total ? next : -1;
    }
    if (cur.base <= 0) return -1;
    if (!state.isSpread) return cur.base - 1;
    if (state.book?.isComic) {
      const parts = computeSpreadPartitions(cur.base - 1);
      const prev = parts[parts.length - 1];
      return prev ? prev.base : Math.max(0, cur.base - 1);
    }
    if (state.coverOffset && cur.base === 1) return 0;
    return Math.max(0, cur.base - 2);
  }

  async function renderFlipMode() {
    els.scrollViewport.hidden = true;
    els.flipViewport.hidden = false;

    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const spread = getSpreadIndices(state.currentPage);
    els.bookFrame.classList.toggle("single-mode", spread.solo);
    els.bookFrame.classList.toggle("wide-spread-solo", spread.isWide);
    els.slotLeft.style.width = `${state.pageW}px`;
    els.slotLeft.style.height = `${state.pageH}px`;
    els.slotRight.style.width = `${spread.isWide ? getWideSlotWidth() : state.pageW}px`;
    els.slotRight.style.height = `${state.pageH}px`;

    await paintCurrentSpread();
    updatePageIndicators();
  }

  async function paintCurrentSpread() {
    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const spread = getSpreadIndices(state.currentPage);
    els.bookFrame.classList.toggle("single-mode", spread.solo);
    els.bookFrame.classList.toggle("wide-spread-solo", spread.isWide);
    els.slotLeft.style.width = `${state.pageW}px`;
    els.slotRight.style.width = `${spread.isWide ? getWideSlotWidth() : state.pageW}px`;

    const opts = getRenderOpts();
    const tasks = [state.book.renderPage(spread.right, els.slotRight, opts)];
    if (!spread.solo) tasks.push(state.book.renderPage(spread.left, els.slotLeft, opts));
    await Promise.all(tasks);

    // Smart background pre-rendering for PDF & Comics (deferred so UI thread stays 60fps)
    if (state.book.preRender) {
      const step = spread.step;
      const isLite = isLiteFlipDevice();
      setTimeout(() => {
        if (!state.book) return;
        state.book.preRender(spread.base + step, opts);
        if (!isLite) {
          state.book.preRender(spread.base + step + 1, opts);
          state.book.preRender(spread.base - 1, opts);
          state.book.preRender(spread.base - 2, opts);
        }
      }, 60);
    }
  }

  function isLiteFlipDevice() {
    return Boolean(window.ShimiPlatform?.isAndroid?.()) || window.innerWidth <= 900;
  }

  async function prepareFlipSheet(deltaDirection) {
    const dir = getFlipDirection();
    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(state.currentPage),
        state.book.ensurePageMeta(state.currentPage + 1),
      ]);
    }
    const curSpread = getSpreadIndices(state.currentPage);
    if (state.book?.ensurePageMeta) {
      if (deltaDirection > 0) {
        const nb = curSpread.base + curSpread.step;
        await Promise.all([
          state.book.ensurePageMeta(nb),
          state.book.ensurePageMeta(nb + 1),
        ]);
      } else {
        await Promise.all([
          state.book.ensurePageMeta(curSpread.base - 1),
          state.book.ensurePageMeta(curSpread.base - 2),
        ]);
      }
    }

    const nextBase = getNextSpreadBase(state.currentPage, deltaDirection);
    if (nextBase < 0 || nextBase >= state.book.totalPages) return null;

    // On mobile/Android phones, skip heavy 3D triple-render and use fast GPU 2D slide
    if (isLiteFlipDevice()) {
      const slideSign = (dir === "rtl" ? 1 : -1) * (deltaDirection > 0 ? 1 : -1);
      return { nextBase, targetDeg: 0, liteSlide: true, slideSign };
    }

    if (state.book?.ensurePageMeta) {
      await Promise.all([
        state.book.ensurePageMeta(nextBase),
        state.book.ensurePageMeta(nextBase + 1),
      ]);
    }
    const nextSpread = getSpreadIndices(nextBase);

    // When transitioning between different layouts (wide landscape <-> portrait spread <-> cover solo),
    // use a clean fade transition instead of 3D sheet flip to prevent any width/aspect glitch.
    const layoutMismatch = curSpread.solo !== nextSpread.solo || curSpread.isWide !== nextSpread.isWide;
    if (layoutMismatch) {
      return { nextBase, targetDeg: 0, fadeOnly: true };
    }

    const opts = getRenderOpts({ skipTextLayer: true });
    const isSingle = curSpread.solo;
    const flipFromLeftSide = !isSingle
      ? (dir === "ltr" && deltaDirection < 0) || (dir === "rtl" && deltaDirection > 0)
      : dir === "rtl" && deltaDirection < 0;

    const sheet = els.flipSheet;
    sheet.style.width = `${curSpread.isWide ? getWideSlotWidth() : state.pageW}px`;
    sheet.style.height = `${state.pageH}px`;
    sheet.style.transition = "none";

    if (isSingle) {
      sheet.style.left = "10px";
      sheet.style.right = "auto";
      sheet.style.transformOrigin = dir === "rtl" ? "right center" : "left center";
    } else if (flipFromLeftSide) {
      sheet.style.left = "10px";
      sheet.style.right = "auto";
      sheet.style.transformOrigin = "right center";
    } else {
      sheet.style.left = "auto";
      sheet.style.right = "10px";
      sheet.style.transformOrigin = "left center";
    }

    if (isSingle) {
      await Promise.all([
        state.book.renderPage(curSpread.right, els.flipFront, opts),
        state.book.renderPage(nextSpread.right, els.flipBack, opts),
        state.book.renderPage(nextSpread.right, els.slotRight, opts),
      ]);
    } else if (flipFromLeftSide) {
      await Promise.all([
        state.book.renderPage(curSpread.left, els.flipFront, opts),
        state.book.renderPage(nextSpread.right, els.flipBack, opts),
        state.book.renderPage(nextSpread.left, els.slotLeft, opts),
      ]);
    } else {
      await Promise.all([
        state.book.renderPage(curSpread.right, els.flipFront, opts),
        state.book.renderPage(nextSpread.left, els.flipBack, opts),
        state.book.renderPage(nextSpread.right, els.slotRight, opts),
      ]);
    }

    const targetDeg = isSingle
      ? dir === "rtl"
        ? deltaDirection > 0 ? 180 : -180
        : deltaDirection > 0 ? -180 : 180
      : flipFromLeftSide ? 180 : -180;
    return { nextBase, targetDeg, fadeOnly: false };
  }

  async function turnPage(deltaDirection) {
    if (!state.book || state.isFlipping) return;
    state.isFlipping = true;

    const prep = await prepareFlipSheet(deltaDirection);
    if (!prep) {
      state.isFlipping = false;
      return;
    }

    PaperSound.play();
    if (prep.liteSlide) {
      const baseEl = els.bookFrame.querySelector(".book-pages-base");
      if (baseEl) {
        baseEl.style.transition = "transform 0.13s ease-out, opacity 0.13s ease-out";
        baseEl.style.transform = `translate3d(${prep.slideSign * 26}px, 0, 0)`;
        baseEl.style.opacity = "0.25";
        await new Promise((r) => setTimeout(r, 130));
      }
      state.currentPage = prep.nextBase;
      await paintCurrentSpread();
      if (baseEl) {
        baseEl.style.transition = "none";
        baseEl.style.transform = `translate3d(${-prep.slideSign * 22}px, 0, 0)`;
        void baseEl.offsetWidth;
        baseEl.style.transition = "transform 0.16s ease-out, opacity 0.16s ease-out";
        baseEl.style.transform = "translate3d(0, 0, 0)";
        baseEl.style.opacity = "1";
      }
      state.isFlipping = false;
      updatePageIndicators();
      return;
    }
    if (prep.fadeOnly) {
      els.bookFrame.classList.add("is-fading");
      await new Promise((r) => setTimeout(r, 110));
      state.currentPage = prep.nextBase;
      await paintCurrentSpread();
      els.bookFrame.classList.remove("is-fading");
      state.isFlipping = false;
      updatePageIndicators();
      return;
    }

    const sheet = els.flipSheet;
    sheet.style.transform = "rotateY(0deg)";
    els.flipShadow.style.opacity = "0.2";
    sheet.hidden = false;
    void sheet.offsetWidth;

    sheet.style.transition = "transform 0.56s cubic-bezier(0.645, 0.045, 0.355, 1.000)";
    sheet.style.transform = `rotateY(${prep.targetDeg}deg)`;
    els.flipShadow.style.opacity = "0.85";

    await new Promise((resolve) => {
      const done = () => {
        sheet.removeEventListener("transitionend", done);
        resolve();
      };
      sheet.addEventListener("transitionend", done);
      setTimeout(done, 620);
    });

    state.currentPage = prep.nextBase;
    await paintCurrentSpread();
    sheet.hidden = true;
    state.isFlipping = false;
    updatePageIndicators();
  }

  /* Interactive Drag-to-Flip on Book Frame */
  let dragState = null;

  els.bookFrame.addEventListener("pointerdown", async (e) => {
    if (state.mode !== "flip" || !state.book || state.isFlipping) return;
    if (e.button !== 0) return;

    const rect = els.bookFrame.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const isLeftHalf = relX < rect.width / 2;
    const edgeThreshold = Math.min(90, rect.width * 0.22);
    const nearLeftEdge = relX < edgeThreshold;
    const nearRightEdge = rect.width - relX < edgeThreshold;

    if (!nearLeftEdge && !nearRightEdge) return; // Allow normal text selection in center

    const dir = getFlipDirection();
    const delta = isLeftHalf ? (dir === "rtl" ? 1 : -1) : (dir === "rtl" ? -1 : 1);

    dragState = {
      startX: e.clientX,
      delta,
      prepared: null,
      active: false,
    };
  });

  window.addEventListener("pointermove", async (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    if (!dragState.active && Math.abs(dx) > 10) {
      // Only start drag-flip if user didn't select text
      if (window.getSelection()?.toString().trim()) {
        dragState = null;
        return;
      }
      dragState.active = true;
      state.isFlipping = true;
      dragState.prepared = await prepareFlipSheet(dragState.delta);
      if (!dragState.prepared) {
        state.isFlipping = false;
        dragState = null;
        return;
      }
      if (dragState.prepared.liteSlide) {
        const prep = dragState.prepared;
        dragState = null;
        PaperSound.play();
        const baseEl = els.bookFrame.querySelector(".book-pages-base");
        if (baseEl) {
          baseEl.style.transition = "transform 0.13s ease-out, opacity 0.13s ease-out";
          baseEl.style.transform = `translate3d(${prep.slideSign * 26}px, 0, 0)`;
          baseEl.style.opacity = "0.25";
          await new Promise((r) => setTimeout(r, 130));
        }
        state.currentPage = prep.nextBase;
        await paintCurrentSpread();
        if (baseEl) {
          baseEl.style.transition = "none";
          baseEl.style.transform = `translate3d(${-prep.slideSign * 22}px, 0, 0)`;
          void baseEl.offsetWidth;
          baseEl.style.transition = "transform 0.16s ease-out, opacity 0.16s ease-out";
          baseEl.style.transform = "translate3d(0, 0, 0)";
          baseEl.style.opacity = "1";
        }
        state.isFlipping = false;
        updatePageIndicators();
        return;
      }
      if (dragState.prepared.fadeOnly) {
        const nextBase = dragState.prepared.nextBase;
        dragState = null;
        PaperSound.play();
        els.bookFrame.classList.add("is-fading");
        await new Promise((r) => setTimeout(r, 110));
        state.currentPage = nextBase;
        await paintCurrentSpread();
        els.bookFrame.classList.remove("is-fading");
        state.isFlipping = false;
        updatePageIndicators();
        return;
      }
      els.flipSheet.style.transition = "none";
      els.flipSheet.hidden = false;
    }

    if (dragState?.active && dragState.prepared) {
      const { targetDeg } = dragState.prepared;
      const progress = Math.min(1, Math.max(0, (targetDeg > 0 ? dx : -dx) / state.pageW));
      els.flipSheet.style.transform = `rotateY(${progress * targetDeg}deg)`;
      els.flipShadow.style.opacity = String(0.2 + Math.sin(progress * Math.PI) * 0.75);
      dragState.progress = progress;
    }
  });

  window.addEventListener("pointerup", async () => {
    if (!dragState) return;
    const ds = dragState;
    dragState = null;

    if (!ds.active) return; // Normal click handled by slot click if needed
    if (!ds.prepared) {
      state.isFlipping = false;
      return;
    }

    const complete = (ds.progress || 0) >= 0.22;
    const sheet = els.flipSheet;
    sheet.style.transition = "transform 0.32s ease-out";
    sheet.style.transform = `rotateY(${complete ? ds.prepared.targetDeg : 0}deg)`;
    if (complete) PaperSound.play();

    await new Promise((r) => setTimeout(r, 340));
    if (complete) state.currentPage = ds.prepared.nextBase;
    await paintCurrentSpread();
    sheet.hidden = true;
    state.isFlipping = false;
    updatePageIndicators();
  });

  /* =========================================================
     THUMBNAILS STRIP
     ========================================================= */
  function toggleThumbnails() {
    if (!state.book) return;
    state.thumbsOpen = !state.thumbsOpen;
    document.body.classList.toggle("has-thumbs", state.thumbsOpen);
    els.thumbsStrip.hidden = !state.thumbsOpen;
    els.thumbsBtn.classList.toggle("active-toggle", state.thumbsOpen);

    if (state.thumbsOpen) {
      buildThumbnailsStrip();
    }
    refreshCurrentView();
  }

  function buildThumbnailsStrip() {
    els.thumbsStrip.innerHTML = "";
    const total = state.book.totalPages;
    for (let i = 0; i < total; i++) {
      const item = document.createElement("div");
      item.className = `thumb-item ${i === state.currentPage ? "active" : ""}`;
      if (state.book.type === "pdf" || state.book.isComic) {
        const c = document.createElement("canvas");
        item.appendChild(c);
        if (i < 30 || Math.abs(i - state.currentPage) < 15) {
          state.book.renderThumbnail(i, c);
        }
      }
      const lbl = document.createElement("span");
      lbl.className = "thumb-label";
      lbl.textContent = String(i + 1);
      item.appendChild(lbl);
      item.addEventListener("click", () => goToPage(i));
      els.thumbsStrip.appendChild(item);
    }
    const activeThumb = els.thumbsStrip.children[state.currentPage];
    if (activeThumb) activeThumb.scrollIntoView({ inline: "center", behavior: "auto" });
  }

  /* =========================================================
     NAVIGATION & MODE SWITCHING
     ========================================================= */
  let currentDeviceType = window.ShimiPlatform?.getDeviceType?.() || "desktop";
  function isPhoneOnlyMode() {
    if (currentDeviceType === "phone" || currentDeviceType === "foldable-closed") return true;
    if (window.ShimiPlatform?.isAndroid?.() && Math.min(window.innerWidth, window.innerHeight) < 600) return true;
    return false;
  }

  function applyDeviceReadingConstraints() {
    const phoneOnly = isPhoneOnlyMode();
    if (els.modeFlipBtn) els.modeFlipBtn.hidden = phoneOnly;
    if (phoneOnly && state.mode === "flip") {
      setMode("scroll", true);
    }
  }

  window.onDeviceTypeChange = function (devType) {
    if (!devType) return;
    currentDeviceType = String(devType);
    applyDeviceReadingConstraints();
    if (state.book) refreshCurrentView();
  };

  function setMode(mode, force = false) {
    if (mode === "flip" && isPhoneOnlyMode()) mode = "scroll";
    if (mode === "webtoon" && (!state.book || !state.book.isComic)) mode = "scroll";
    if (!force && state.mode === mode) return;
    state.mode = mode;
    if (mode !== "webtoon") localStorage.setItem("reader_mode", mode);
    if (state.bookId) {
      const modeKey = state.activeBookFolder
        ? `reader_mode_s_${state.activeBookFolder}`
        : `reader_mode_b_${state.bookId}`;
      localStorage.setItem(modeKey, mode);
    }

    els.modeScrollBtn.classList.toggle("active", mode === "scroll");
    els.modeFlipBtn.classList.toggle("active", mode === "flip");
    if (els.modeWebtoonBtn) els.modeWebtoonBtn.classList.toggle("active", mode === "webtoon");
    els.flipOptions.hidden = !(state.book && mode === "flip");

    if (!state.book) return;
    computeLayoutMetrics();
    if (mode === "scroll" || mode === "webtoon") renderScrollMode();
    else renderFlipMode();
  }

  function refreshCurrentView() {
    if (!state.book) return;
    computeLayoutMetrics();
    if (state.mode === "scroll" || state.mode === "webtoon") renderScrollMode();
    else renderFlipMode();
  }

  function goToPage(pageIndex) {
    if (!state.book) return;
    const clamped = Math.min(Math.max(0, pageIndex), state.book.totalPages - 1);
    state.currentPage = clamped;
    if (state.mode === "scroll" || state.mode === "webtoon") {
      jumpScrollTo(clamped, true);
      ensureScrollWindowRendered(clamped);
    } else {
      paintCurrentSpread();
    }
    updatePageIndicators();
  }

  function openDrawer(drawerEl) {
    closeAllDrawers();
    drawerEl.classList.add("open");
    els.drawerBackdrop.classList.add("open");
  }

  function closeAllDrawers() {
    els.tocDrawer.classList.remove("open");
    els.searchDrawer.classList.remove("open");
    els.notesDrawer.classList.remove("open");
    els.drawerBackdrop.classList.remove("open");
  }

  /* =========================================================
     TEXT SELECTION -> HIGHLIGHT / NOTE / COPY
     ========================================================= */
  document.addEventListener("mouseup", () => {
    if (!state.book) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel?.toString().trim();
      if (!text || text.length < 2) {
        els.selectionPopover.hidden = true;
        state.pendingSelection = null;
        return;
      }
      const node = sel.anchorNode?.parentElement;
      const pageEl = node?.closest("[data-page-index]");
      if (!pageEl) {
        els.selectionPopover.hidden = true;
        return;
      }
      const pageIndex = parseInt(pageEl.dataset.pageIndex, 10);
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      state.pendingSelection = { text, pageIndex };

      const pop = els.selectionPopover;
      pop.style.top = `${Math.max(60, rect.top - 46)}px`;
      pop.style.left = `${Math.min(window.innerWidth - 230, Math.max(10, rect.left))}px`;
      pop.hidden = false;
    }, 20);
  });

  async function saveHighlight(color, note = "") {
    if (!state.pendingSelection || !state.bookId) return;
    const ann = {
      id: `hl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      bookId: state.bookId,
      type: "highlight",
      pageIndex: state.pendingSelection.pageIndex,
      text: state.pendingSelection.text,
      color,
      note,
      createdAt: Date.now(),
    };
    await ReaderStorage.saveAnnotation(ann);
    state.annotations.push(ann);
    els.selectionPopover.hidden = true;
    window.getSelection()?.removeAllRanges();
    renderNotesList();
    refreshCurrentView();
  }

  document.querySelectorAll(".hl-dot").forEach((btn) => {
    btn.addEventListener("click", () => saveHighlight(btn.dataset.color));
  });

  els.addNoteBtn.addEventListener("click", async () => {
    const note = await uiPrompt(L("اكتب ملاحظتك على النص المحدد:", "Write a note for the selected text:"), "", L("إضافة ملاحظة", "Add Note"));
    if (note !== null && note.trim()) {
      saveHighlight("yellow", note.trim());
    }
  });

  els.copyTextBtn.addEventListener("click", () => {
    if (state.pendingSelection?.text) {
      navigator.clipboard?.writeText(state.pendingSelection.text);
    }
    els.selectionPopover.hidden = true;
  });

  /* =========================================================
     EVENT LISTENERS
     ========================================================= */
  els.libraryBtn.addEventListener("click", showLibrary);
  els.fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) openNewFile(file);
    e.target.value = "";
  });
  let isSyncingFolders = false;
  async function autoSyncWatchedFolders(showAlertIfNone = false) {
    if (isSyncingFolders || isDeletingLibraryItem) return;
    isSyncingFolders = true;
    const myGen = syncGeneration;
    try {
      const [allBooks, seriesMetaMap] = await Promise.all([
        ReaderStorage.getAllBooks(),
        ReaderStorage.getAllSeriesMeta(),
      ]);
      if (myGen !== syncGeneration) return;
      const watched = [];
      for (const [folderName, meta] of seriesMetaMap.entries()) {
        if (meta?.folderPath && !deletedFoldersSession.has(folderName)) {
          watched.push({ folderName, folderPath: meta.folderPath });
        }
      }
      if (!watched.length) return;

      const resp = window.ShimiPlatform
        ? await window.ShimiPlatform.scanFolders(watched)
        : await (async () => {
            const r = await fetch("/api/scan_folders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ folders: watched }),
            });
            return r.ok ? await r.json() : { ok: false, files: [] };
          })();
      if (myGen !== syncGeneration) return;
      const data = resp;
      if (!data || !data.ok || !Array.isArray(data.files) || myGen !== syncGeneration) return;

      const existingKeys = new Set(
        allBooks.map((b) => `${b.folder || ""}::${b.fileName}::${b.buffer?.byteLength ?? -1}`)
      );
      const existingIds = new Set(allBooks.map((b) => b.id));

      const newFiles = data.files.filter((f) => {
        if (deletedFoldersSession.has(f.folder)) return false;
        const meta = seriesMetaMap.get(f.folder);
        if (!meta?.folderPath) return false;
        if (Array.isArray(meta.ignoredFiles) && meta.ignoredFiles.includes(f.name)) return false;
        const id = `${f.folder}_${f.name}_${f.size}`;
        const key = `${f.folder}::${f.name}::${f.size}`;
        return !existingIds.has(id) && !existingKeys.has(key);
      });

      if (!newFiles.length) {
        if (showAlertIfNone) {
          uiAlert(L("المجلد محدّث بالفعل، لا توجد فصول جديدة.", "Folder is up to date; no new chapters found."));
        }
        return;
      }

      els.loadingOverlay.hidden = false;
      let addedCount = 0;

      for (let i = 0; i < newFiles.length; i++) {
        if (myGen !== syncGeneration) break;
        const f = newFiles[i];
        const folderName = f.folder || "سلسلة مستوردة";
        if (deletedFoldersSession.has(folderName)) continue;

        els.loadingText.textContent = L(
          `اكتشاف تلقائي (${i + 1} / ${newFiles.length}): ${f.name}`,
          `Auto-discovering (${i + 1} / ${newFiles.length}): ${f.name}`
        );
        try {
          const buffer = window.ShimiPlatform
            ? await window.ShimiPlatform.readLocalFileBuffer(f.token)
            : await (async () => {
                const fr = await fetch(`/api/local_file?token=${encodeURIComponent(f.token)}`);
                if (!fr.ok) throw new Error("read failed");
                return await fr.arrayBuffer();
              })();
          if (myGen !== syncGeneration || deletedFoldersSession.has(folderName)) break;

          // Re-verify the series wasn't deleted while we were reading the file
          const latestMetaMap = await ReaderStorage.getAllSeriesMeta();
          if (!latestMetaMap.get(folderName)?.folderPath) continue;

          const id = `${folderName}_${f.name}_${f.size}`;
          const siblings = allBooks.filter((b) => (b.folder || "") === folderName);
          const inheritedCats = siblings[0]?.categories || [];
          const hasCustomOrd = siblings.some((b) => typeof b.customOrder === "number");
          const maxOrd = hasCustomOrd
            ? Math.max(-1, ...siblings.map((b) => (typeof b.customOrder === "number" ? b.customOrder : -1)))
            : null;

          const book = await BookEngine.loadBuffer(buffer, f.name);
          const coverDataUrl = await book.getCoverDataUrl();

          if (myGen !== syncGeneration || deletedFoldersSession.has(folderName)) {
            book.cleanup();
            break;
          }

          const newRec = {
            id,
            fileName: f.name,
            title: book.title,
            type: book.type,
            folder: folderName,
            categories: inheritedCats.length ? inheritedCats : (book.comicGenres?.length ? book.comicGenres : []),
            author: book.author || siblings[0]?.author || "",
            year: book.year || siblings[0]?.year || "",
            publisher: book.publisher || siblings[0]?.publisher || "",
            synopsis: book.synopsis || "",
            buffer,
            coverDataUrl,
            totalPages: book.totalPages,
            lastPage: 0,
            lastOpened: Date.now(),
            customOrder: maxOrd !== null ? maxOrd + 1 + addedCount : undefined,
          };
          await ReaderStorage.saveBook(newRec);
          allBooks.push(newRec);
          book.cleanup();
          addedCount++;
        } catch (err) {
          console.warn("Auto-sync skipped file:", f.name, err);
        }
      }

      els.loadingOverlay.hidden = true;
      if (addedCount > 0 && myGen === syncGeneration) {
        if (!els.libraryScreen.hidden) {
          await renderBookshelf();
        }
        // Also refresh nextVolumeRecord if user is currently reading a book in an updated series
        if (state.book && state.bookId && state.activeBookFolder) {
          const updatedAll = await ReaderStorage.getAllBooks();
          const siblings = updatedAll
            .filter((x) => (x.folder || "") === state.activeBookFolder)
            .sort(compareSiblingsByOrder);
          const idx = siblings.findIndex((x) => x.id === state.bookId);
          state.prevVolumeRecord = idx > 0 ? siblings[idx - 1] : null;
          state.nextVolumeRecord = idx !== -1 && idx + 1 < siblings.length ? siblings[idx + 1] : null;
          updatePageIndicators();
        }
      }
    } catch {
      // Ignore background sync errors when offline or in browser-only mode
    } finally {
      isSyncingFolders = false;
    }
  }

  els.addSeriesBtn.addEventListener("click", async () => {
    try {
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.pickFolder()
        : await (await fetch("/api/pick_folder", { method: "POST" })).json();
      if (data.cancelled) return;
      if (!data.ok || !data.files?.length) {
        uiAlert("لم يتم العثور على ملفات PDF أو EPUB أو CBR/CBZ داخل السلسلة المحددة.");
        return;
      }

      els.loadingOverlay.hidden = false;
      const seriesMetaMap = await ReaderStorage.getAllSeriesMeta();
      const discoveredFolders = new Map();

      for (let i = 0; i < data.files.length; i++) {
        const f = data.files[i];
        els.loadingText.textContent = L(
          `جاري استيراد (${i + 1} / ${data.files.length}): ${f.name}`,
          `Importing (${i + 1} / ${data.files.length}): ${f.name}`
        );
        try {
          const buffer = window.ShimiPlatform
            ? await window.ShimiPlatform.readLocalFileBuffer(f.token)
            : await (await fetch(`/api/local_file?token=${encodeURIComponent(f.token)}`)).arrayBuffer();
          const folderName = f.folder || "سلسلة مستوردة";
          if (f.folderPath && !discoveredFolders.has(folderName)) {
            discoveredFolders.set(folderName, f.folderPath);
          }
          const id = `${folderName}_${f.name}_${f.size}`;
          const existing = await ReaderStorage.getBook(id);
          const book = await BookEngine.loadBuffer(buffer, f.name);
          const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());

          await ReaderStorage.saveBook({
            id,
            fileName: f.name,
            title: existing?.title || book.title,
            type: book.type,
            folder: folderName,
            categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
            author: existing?.author || book.author || "",
            year: existing?.year || book.year || "",
            publisher: existing?.publisher || book.publisher || "",
            synopsis: existing?.synopsis || book.synopsis || "",
            buffer,
            coverDataUrl,
            totalPages: book.totalPages,
            lastPage: existing?.lastPage || 0,
            lastOpened: existing?.lastOpened || Date.now(),
            customOrder: existing?.customOrder,
          });
          book.cleanup();
        } catch (err) {
          console.warn("Skipped file:", f.name, err);
        }
      }

      for (const [fName, fPath] of discoveredFolders.entries()) {
        deletedFoldersSession.delete(fName);
        const prevMeta = seriesMetaMap.get(fName) || {};
        await ReaderStorage.saveSeriesMeta({
          ...prevMeta,
          folderName: fName,
          folderPath: fPath,
          ignoredFiles: [],
        });
      }

      els.loadingOverlay.hidden = true;
      state.activeFolder = "ALL";
      await renderBookshelf();
    } catch {
      // Fallback to browser picker if server endpoint unavailable
      els.folderInput.click();
    }
  });

  els.folderInput.addEventListener("change", (e) => {
    if (e.target.files?.length) importFolderFiles(e.target.files);
    e.target.value = "";
  });
  els.librarySearchScope.addEventListener("change", () => {
    state.librarySearchScope = els.librarySearchScope.value;
    renderBookshelf();
  });
  els.librarySearchInput.addEventListener("input", () => {
    state.libraryQuery = els.librarySearchInput.value;
    renderBookshelf();
  });
  els.sortBySelect.addEventListener("change", () => {
    state.sortBy = els.sortBySelect.value;
    localStorage.setItem("reader_sortBy", state.sortBy);
    renderBookshelf();
  });
  els.sortOrderBtn.addEventListener("click", () => {
    state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
    localStorage.setItem("reader_sortOrder", state.sortOrder);
    renderBookshelf();
  });

  // Category Modal Events
  els.catSearchInput.addEventListener("input", renderCategoryModalChips);
  els.addCustomCatBtn.addEventListener("click", () => {
    const val = els.catSearchInput.value.trim();
    if (!val) return;
    if (!state.customGenres.includes(val) && !REGULAR_GENRES.includes(val) && !LIGHT_NOVEL_GENRES.includes(val)) {
      state.customGenres.push(val);
      localStorage.setItem("reader_customGenres", JSON.stringify(state.customGenres));
    }
    state.editingCategories.add(val);
    els.catSearchInput.value = "";
    renderCategoryModalChips();
  });
  els.closeCatModalBtn.addEventListener("click", () => { els.categoryModal.hidden = true; });
  els.cancelCatBtn.addEventListener("click", () => { els.categoryModal.hidden = true; });
  async function translateWebText(text, targetLang = "ar") {
    if (window.ShimiPlatform) return await window.ShimiPlatform.translateText(text, targetLang);
    const resp = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text.slice(0, 3800), tl: targetLang }),
    });
    return await resp.json();
  }

  els.fetchGenresBtn.addEventListener("click", async () => {
    const q = state.editingQueryName;
    if (!q) return;
    els.fetchGenresBtn.disabled = true;
    els.fetchStatusLabel.textContent = L("جاري البحث على الإنترنت...", "Searching online...");
    try {
      const btype = els.fetchTypeSelect.value;
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.fetchGenres(q, btype)
        : await (await fetch(`/api/fetch_genres?q=${encodeURIComponent(q)}&type=${encodeURIComponent(btype)}`)).json();
      if (!data.ok) {
        els.fetchStatusLabel.textContent = L("لم يتم العثور على تصنيفات مطابقة.", "No matching info found.");
      } else {
        const mapped = mapRawGenresToApp(data.rawGenres, data.kind);
        for (const g of mapped) state.editingCategories.add(g);
        if (data.author && !els.seriesAuthorInput.value.trim()) els.seriesAuthorInput.value = data.author;
        if (data.year && !els.seriesYearInput.value.trim()) els.seriesYearInput.value = data.year;
        if (data.publisher && !els.seriesPublisherInput.value.trim()) els.seriesPublisherInput.value = data.publisher;
        if (data.synopsis && !els.seriesCustomFields.hidden && !els.seriesSynopsisInput.value.trim()) {
          if (state.editingIsArabic) {
            els.fetchStatusLabel.textContent = L("جاري ترجمة النبذة للعربية...", "Translating synopsis...");
            const tr = await translateWebText(data.synopsis, "ar");
            els.seriesSynopsisInput.value = tr.ok && tr.translated ? tr.translated : data.synopsis;
          } else {
            els.seriesSynopsisInput.value = data.synopsis;
          }
        }
        renderCategoryModalChips();
        els.fetchStatusLabel.textContent = L(
          `✓ تم جلب ${mapped.length} تصنيف من ${data.source} (${data.matchedTitle})`,
          `✓ Fetched ${mapped.length} genres from ${data.source} (${data.matchedTitle})`
        );
      }
    } catch {
      els.fetchStatusLabel.textContent = L("تعذر الاتصال بالإنترنت.", "Could not connect to the internet.");
    } finally {
      els.fetchGenresBtn.disabled = false;
    }
  });

  els.seriesCoverInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.editingSeriesCover = reader.result;
      els.clearSeriesCoverBtn.hidden = false;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
  els.clearSeriesCoverBtn.addEventListener("click", () => {
    state.editingSeriesCover = null;
    els.clearSeriesCoverBtn.hidden = true;
  });

  els.saveCatBtn.addEventListener("click", async () => {
    const cats = Array.from(state.editingCategories);
    const newTitle = els.editTitleInput.value.trim();
    const author = els.seriesAuthorInput.value.trim();
    const year = els.seriesYearInput.value.trim();
    const publisher = els.seriesPublisherInput.value.trim();
    const synopsis = els.seriesSynopsisInput.value.trim();

    if (state.editingCatFolderBooks.length) {
      const oldFolder = state.editingCatFolderName;
      const finalFolder = newTitle || oldFolder;
      await Promise.all(
        state.editingCatFolderBooks.map(async (id) => {
          const patch = { categories: cats, folder: finalFolder };
          if (year) {
            const rec = await ReaderStorage.getBook(id);
            if (rec && !rec.year) patch.year = year;
          }
          return ReaderStorage.updateBookMeta(id, patch);
        })
      );
      if (oldFolder) {
        const metaMap = await ReaderStorage.getAllSeriesMeta();
        const prevMeta = metaMap.get(oldFolder) || {};
        if (finalFolder !== oldFolder) {
          await ReaderStorage.deleteSeriesMeta(oldFolder);
          if (state.activeFolder === oldFolder) state.activeFolder = finalFolder;
        }
        await ReaderStorage.saveSeriesMeta({
          ...prevMeta,
          folderName: finalFolder,
          coverDataUrl: state.editingSeriesCover || null,
          author,
          year,
          publisher,
          synopsis,
        });
      }
      state.editingCatFolderBooks = [];
      state.editingCatFolderName = "";
    } else if (state.editingCatBookId) {
      const bookId = state.editingCatBookId;
      const patch = {
        categories: cats,
        folder: els.bookSeriesSelect.value || "كتب فردية",
        author,
        year,
        publisher,
        synopsis,
      };
      if (newTitle) patch.title = newTitle;
      await ReaderStorage.updateBookMeta(bookId, patch);
      if (!els.bookDetailsModal.hidden && state.previewBookRecord?.id === bookId) {
        const updated = await ReaderStorage.getBook(bookId);
        if (updated) openBookDetails(updated);
      }
      state.editingCatBookId = "";
    }
    els.categoryModal.hidden = true;
    renderBookshelf();
  });

  els.deleteItemModalBtn.addEventListener("click", async () => {
    if (state.editingCatFolderBooks.length && state.editingCatFolderName) {
      const allBooks = await ReaderStorage.getAllBooks();
      const folderBooks = allBooks.filter((b) => (b.folder || "كتب فردية") === state.editingCatFolderName);
      els.categoryModal.hidden = true;
      await deleteSeries(state.editingCatFolderName, folderBooks);
    } else if (state.editingCatBookId) {
      const rec = await ReaderStorage.getBook(state.editingCatBookId);
      els.categoryModal.hidden = true;
      els.bookDetailsModal.hidden = true;
      if (rec) await deleteSingleBook(rec.id, rec.title);
    }
  });

  els.addToSeriesInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []).filter((f) => /\.(pdf|epub|cbr|cbz)$/i.test(f.name));
    const targetFolder = state.addingToSeriesName;
    e.target.value = "";
    if (!files.length || !targetFolder) return;

    els.loadingOverlay.hidden = false;
    const allBooks = await ReaderStorage.getAllBooks();
    const existingInSeries = allBooks.filter((b) => (b.folder || "") === targetFolder);
    const inheritedCats = existingInSeries[0]?.categories || [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      els.loadingText.textContent = `جاري إضافة (${i + 1} / ${files.length}) إلى ${targetFolder}...`;
      try {
        const buffer = await file.arrayBuffer();
        const id = `${targetFolder}_${file.name}_${file.size}`;
        const existing = await ReaderStorage.getBook(id);
        const book = await BookEngine.loadBuffer(buffer, file.name);
        const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());
        await ReaderStorage.saveBook({
          id,
          fileName: file.name,
          title: book.title,
          type: book.type,
          folder: targetFolder,
          categories: existing?.categories?.length ? existing.categories : (inheritedCats.length ? inheritedCats : (book.comicGenres?.length ? book.comicGenres : [])),
          author: existing?.author || book.author || "",
          year: existing?.year || book.year || "",
          publisher: existing?.publisher || book.publisher || "",
          synopsis: existing?.synopsis || book.synopsis || "",
          buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: existing?.lastPage || 0,
          lastOpened: existing?.lastOpened || Date.now(),
        });
        book.cleanup();
      } catch (err) {
        console.warn("Skipped:", file.name, err);
      }
    }
    els.loadingOverlay.hidden = true;
    renderBookshelf();
  });

  els.dailyGoalInput.addEventListener("change", () => {
    const val = Math.max(1, parseInt(els.dailyGoalInput.value, 10) || 25);
    state.dailyGoal = val;
    localStorage.setItem("reader_dailyGoal", String(val));
    renderStatsModal();
  });

  // Intro Welcome Modal (Amo Bibo)
  function openExternalUrl(url) {
    if (window.ShimiPlatform) {
      window.ShimiPlatform.openExternalUrl(url);
      return;
    }
    fetch("/api/open_url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    }).catch(() => window.open(url, "_blank", "noopener"));
  }
  const toggleUiLang = () => {
    const next = ReaderI18n.lang === "ar" ? "en" : "ar";
    ReaderI18n.apply(next);
    updateSortUI();
    renderBookshelf();
  };
  els.langToggleBtn.addEventListener("click", toggleUiLang);
  els.introLangBtn.addEventListener("click", toggleUiLang);

  els.introTiktokBtn.addEventListener("click", () => openExternalUrl(els.introTiktokBtn.dataset.url));
  els.introKofiBtn.addEventListener("click", () => openExternalUrl(els.introKofiBtn.dataset.url));
  els.closeIntroBtn.addEventListener("click", () => { els.introModal.hidden = true; });

  // Book Converter (PDF <-> EPUB)
  let convSource = null; // { buffer, fileName, type }
  let lastConvertedResult = null;

  async function saveConvertedBlobNative(blob, outName) {
    try {
      const data = window.ShimiPlatform
        ? await window.ShimiPlatform.saveFile(outName, blob)
        : await (await fetch(`/api/save_file?name=${encodeURIComponent(outName)}`, {
            method: "POST",
            headers: { "Content-Type": "application/octet-stream" },
            body: blob,
          })).json();
      if (data.ok) return { ok: true, path: data.path };
      if (data.cancelled) return { ok: false, cancelled: true };
    } catch {
      // Fallback to browser download
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    URL.revokeObjectURL(a.href);
    return { ok: true, path: outName };
  }

  function updateConvSourceUI() {
    els.saveConvAsBtn.hidden = true;
    lastConvertedResult = null;
    if (!convSource) {
      els.convPdfModeRow.hidden = true;
      els.convComicTargetRow.hidden = true;
      els.startConvertBtn.disabled = true;
      els.convStatusText.textContent = "";
      return;
    }
    const isPdf = convSource.type === "pdf";
    const isComic = convSource.type === "cbr" || convSource.type === "cbz";
    els.convPdfModeRow.hidden = !isPdf;
    els.convComicTargetRow.hidden = !isComic;
    els.startConvertBtn.disabled = false;
    if (isPdf) {
      els.convStatusText.textContent = L(`جاهز للتحويل: PDF ← EPUB (${convSource.fileName})`, `Ready: PDF → EPUB (${convSource.fileName})`);
    } else if (isComic) {
      const target = els.convComicTargetSelect.value.toUpperCase();
      els.convStatusText.textContent = L(
        `جاهز للتحويل: ${convSource.type.toUpperCase()} ← ${target} (${convSource.fileName})`,
        `Ready: ${convSource.type.toUpperCase()} → ${target} (${convSource.fileName})`
      );
    } else {
      els.convStatusText.textContent = L(`جاهز للتحويل: EPUB ← PDF (${convSource.fileName})`, `Ready: EPUB → PDF (${convSource.fileName})`);
    }
  }

  els.openConverterBtn.addEventListener("click", async () => {
    convSource = null;
    els.convFileInput.value = "";
    els.convProgressBar.hidden = true;
    els.convProgressFill.style.width = "0%";
    els.convLibrarySelect.innerHTML = `<option value="">${L("-- اختر كتاباً --", "-- Select a book --")}</option>`;
    const books = await ReaderStorage.getAllBooks();
    for (const b of books) {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = `[${b.type.toUpperCase()}] ${b.title}`;
      els.convLibrarySelect.appendChild(opt);
    }
    updateConvSourceUI();
    els.converterModal.hidden = false;
  });

  els.closeConvBtn.addEventListener("click", () => { els.converterModal.hidden = true; });
  els.cancelConvBtn.addEventListener("click", () => { els.converterModal.hidden = true; });

  els.convFileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    els.convLibrarySelect.value = "";
    const low = file.name.toLowerCase();
    const ftype = low.endsWith(".pdf") ? "pdf" : low.endsWith(".cbr") ? "cbr" : low.endsWith(".cbz") ? "cbz" : "epub";
    convSource = { buffer: await file.arrayBuffer(), fileName: file.name, type: ftype };
    updateConvSourceUI();
  });

  els.convComicTargetSelect.addEventListener("change", () => updateConvSourceUI());

  els.exportPageBtn.addEventListener("click", async () => {
    if (!state.book?.exportPageBlob) return;
    els.exportPageBtn.disabled = true;
    try {
      const exported = await state.book.exportPageBlob(state.currentPage);
      if (!exported?.blob) {
        alert(L("تعذر تصدير الصفحة الحالية.", "Failed to export current page."));
        return;
      }
      const safeTitle = (state.book.title || "page").replace(/[\x5c/:*?<>|\x22]+/g, "_").slice(0, 60);
      const outName = `${safeTitle}_p${state.currentPage + 1}.${exported.ext || "png"}`;
      await saveConvertedBlobNative(exported.blob, outName);
    } catch (err) {
      console.error(err);
      alert(L("حدث خطأ أثناء حفظ الصفحة.", "Error while saving page image."));
    } finally {
      els.exportPageBtn.disabled = false;
    }
  });

  els.convLibrarySelect.addEventListener("change", async () => {
    const id = els.convLibrarySelect.value;
    if (!id) {
      convSource = null;
      updateConvSourceUI();
      return;
    }
    els.convFileInput.value = "";
    const rec = await ReaderStorage.getBook(id);
    if (rec) {
      convSource = { buffer: rec.buffer, fileName: rec.fileName, type: rec.type };
      updateConvSourceUI();
    }
  });

  els.startConvertBtn.addEventListener("click", async () => {
    if (!convSource) return;
    els.startConvertBtn.disabled = true;
    els.convProgressBar.hidden = false;
    els.convProgressFill.style.width = "0%";

    const onProg = (done, total) => {
      const pct = Math.round((done / Math.max(1, total)) * 100);
      els.convProgressFill.style.width = `${pct}%`;
      els.convStatusText.textContent = L(
        `جاري التحويل... صفحة ${done} من ${total} (${pct}%)`,
        `Converting... page ${done} of ${total} (${pct}%)`
      );
    };

    try {
      let res;
      if (convSource.type === "pdf") {
        res = await BookConverter.pdfToEpub(convSource.buffer, convSource.fileName, onProg, els.convPdfModeSelect.value);
      } else if (convSource.type === "cbr" || convSource.type === "cbz") {
        const target = els.convComicTargetSelect.value;
        res = target === "cbz"
          ? await BookConverter.comicToCbz(convSource.buffer, convSource.fileName, onProg)
          : await BookConverter.comicToPdf(convSource.buffer, convSource.fileName, onProg);
      } else {
        res = await BookConverter.epubToPdf(convSource.buffer, convSource.fileName, onProg);
      }

      lastConvertedResult = res;
      els.saveConvAsBtn.hidden = false;

      if (els.convAddToLib.checked) {
        const book = await BookEngine.loadBuffer(res.buffer, res.outName);
        const coverDataUrl = await book.getCoverDataUrl();
        const id = `conv_${res.outName}_${res.buffer.byteLength}`;
        await ReaderStorage.saveBook({
          id,
          fileName: res.outName,
          title: book.title,
          type: book.type,
          folder: "كتب فردية",
          author: book.author || "",
          year: book.year || "",
          publisher: book.publisher || "",
          synopsis: book.synopsis || "",
          buffer: res.buffer,
          coverDataUrl,
          totalPages: book.totalPages,
          lastPage: 0,
          lastOpened: Date.now(),
        });
        book.cleanup();
        renderBookshelf();
      }

      els.convStatusText.textContent = L("اختر مكان حفظ الملف...", "Choose where to save the file...");
      const saveRes = await saveConvertedBlobNative(res.blob, res.outName);
      if (saveRes.ok) {
        els.convStatusText.textContent = L(
          `✓ تم التحويل والحفظ بنجاح: ${saveRes.path}`,
          `✓ Converted and saved: ${saveRes.path}`
        );
      } else {
        els.convStatusText.textContent = L(
          `✓ تم التحويل (يمكنك الحفظ بالضغط على زر الحفظ بالأسفل)`,
          `✓ Converted (click Save As below to save to disk)`
        );
      }
    } catch (err) {
      console.error(err);
      els.convStatusText.textContent = L("حدث خطأ أثناء التحويل.", "Conversion failed.");
    } finally {
      els.startConvertBtn.disabled = false;
    }
  });

  els.saveConvAsBtn.addEventListener("click", async () => {
    if (!lastConvertedResult) return;
    const saveRes = await saveConvertedBlobNative(lastConvertedResult.blob, lastConvertedResult.outName);
    if (saveRes.ok) {
      els.convStatusText.textContent = L(
        `✓ تم الحفظ بنجاح: ${saveRes.path}`,
        `✓ Saved to: ${saveRes.path}`
      );
    }
  });

  els.closeBdModalBtn.addEventListener("click", () => { els.bookDetailsModal.hidden = true; });
  els.startReadingBtn.addEventListener("click", () => {
    const rec = state.previewBookRecord;
    els.bookDetailsModal.hidden = true;
    if (rec) openStoredBook(rec.id);
  });
  els.editBdMetaBtn.addEventListener("click", () => {
    if (state.previewBookRecord) openCategoryModal(state.previewBookRecord);
  });
  els.deleteBdBookBtn.addEventListener("click", async () => {
    const rec = state.previewBookRecord;
    if (!rec) return;
    els.bookDetailsModal.hidden = true;
    await deleteSingleBook(rec.id, rec.title);
  });

  // Eye-care, Focus Mode, Next Volume, Translation, Backup/Restore
  els.eyeCareBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.eyeCarePanel.hidden = !els.eyeCarePanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.eyeCarePanel.hidden && !els.eyeCarePanel.contains(e.target) && e.target !== els.eyeCareBtn) {
      els.eyeCarePanel.hidden = true;
    }
  });
  els.brightnessSlider.addEventListener("input", () => {
    state.brightness = parseInt(els.brightnessSlider.value, 10);
    localStorage.setItem("reader_brightness", String(state.brightness));
    applyEyeCare();
  });
  els.blueLightSlider.addEventListener("input", () => {
    state.blueLight = parseInt(els.blueLightSlider.value, 10);
    localStorage.setItem("reader_blueLight", String(state.blueLight));
    applyEyeCare();
  });
  els.contrastSlider.addEventListener("input", () => {
    state.contrast = parseInt(els.contrastSlider.value, 10);
    localStorage.setItem("reader_contrast", String(state.contrast));
    applyEyeCare();
  });
  els.saturationSlider.addEventListener("input", () => {
    state.saturation = parseInt(els.saturationSlider.value, 10);
    localStorage.setItem("reader_saturation", String(state.saturation));
    applyEyeCare();
  });
  els.nightDimToggle.addEventListener("change", () => {
    state.nightDim = els.nightDimToggle.checked;
    localStorage.setItem("reader_nightDim", String(state.nightDim));
    applyEyeCare();
  });
  els.resetFiltersBtn.addEventListener("click", () => {
    state.brightness = 100;
    state.blueLight = 0;
    state.contrast = 100;
    state.saturation = 100;
    state.nightDim = false;
    localStorage.setItem("reader_brightness", "100");
    localStorage.setItem("reader_blueLight", "0");
    localStorage.setItem("reader_contrast", "100");
    localStorage.setItem("reader_saturation", "100");
    localStorage.setItem("reader_nightDim", "false");
    applyEyeCare();
  });

  els.focusModeBtn.addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    document.body.classList.toggle("focus-mode", state.focusMode);
    document.body.classList.remove("focus-reveal");
    els.focusModeBtn.classList.toggle("active-toggle", state.focusMode);
    window.ShimiPlatform?.setImmersiveMode(state.focusMode);
  });
  window.addEventListener("mousemove", (e) => {
    if (!state.focusMode) return;
    const nearEdge = e.clientY < 64 || e.clientY > window.innerHeight - 54;
    document.body.classList.toggle("focus-reveal", nearEdge);
  });
  // Allow tapping center of screen to reveal/hide bars in Focus Mode on mobile/tablet
  els.readerMain.addEventListener("click", (e) => {
    if (!state.focusMode || !state.book) return;
    const rect = els.readerMain.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
    if (relX > 0.28 && relX < 0.72) {
      document.body.classList.toggle("focus-reveal");
    }
  });

  els.nextVolBtn.addEventListener("click", () => {
    if (state.nextVolumeRecord) openStoredBook(state.nextVolumeRecord.id);
  });

  els.translateBtn.addEventListener("click", async () => {
    const text = state.pendingSelection?.text;
    if (!text) return;
    els.selectionPopover.hidden = true;
    els.translateToastBody.textContent = "جاري الترجمة...";
    els.translateToast.hidden = false;
    try {
      const data = await translateWebText(text, "ar");
      els.translateToastBody.textContent = data.ok && data.translated
        ? data.translated
        : (data.error || "تعذرت الترجمة (تأكد من الاتصال بالإنترنت).");
    } catch {
      els.translateToastBody.textContent = "تعذرت الترجمة (تأكد من الاتصال بالإنترنت).";
    }
  });
  els.closeTranslateBtn.addEventListener("click", () => {
    els.translateToast.hidden = true;
  });

  els.backupBtn.addEventListener("click", async () => {
    const [books, annotations, seriesMetaMap] = await Promise.all([
      ReaderStorage.getAllBooks(),
      ReaderStorage.getAllAnnotations(),
      ReaderStorage.getAllSeriesMeta(),
    ]);
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      booksMeta: books.map((b) => ({
        id: b.id,
        title: b.title,
        customOrder: b.customOrder,
        categories: b.categories || [],
        lastPage: b.lastPage || 0,
        status: b.status || "",
        lastOpened: b.lastOpened || 0,
      })),
      seriesMeta: Array.from(seriesMetaMap.values()),
      annotations,
      customGenres: state.customGenres,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const outName = `BookReader_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    if (window.ShimiPlatform?.isAndroid?.()) {
      await saveConvertedBlobNative(blob, outName);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  function toggleKeepBlanks(forceKeep = null) {
    if (!state.book || !state.bookId) return;
    state.keepBlanks = forceKeep !== null ? forceKeep : !state.keepBlanks;
    localStorage.setItem(`reader_keepBlanks_${state.bookId}`, String(state.keepBlanks));
    state.book.setHideBlanks(!state.keepBlanks);
    els.blankPagesBtn.classList.toggle("active-toggle", state.keepBlanks);
    els.blankPagesToast.hidden = true;
    buildToc();
    refreshCurrentView();
    updatePageIndicators();
  }

  els.blankPagesBtn.addEventListener("click", () => toggleKeepBlanks());
  els.coverOffsetBtn.addEventListener("click", () => {
    if (!state.book) return;
    state.coverOffset = !state.coverOffset;
    if (state.bookId) localStorage.setItem(`reader_coverOffset_${state.bookId}`, String(state.coverOffset));
    els.coverOffsetBtn.classList.toggle("active-toggle", state.coverOffset);
    refreshCurrentView();
  });
  els.restoreBlanksBtn.addEventListener("click", () => toggleKeepBlanks(true));
  els.closeBlankToastBtn.addEventListener("click", () => { els.blankPagesToast.hidden = true; });

  function updateZoomLabel() {
    if (!state.book) return;
    if (state.book.type === "epub") {
      els.zoomLabel.textContent = `${Math.round((state.fontSize / 19) * 100)}%`;
    } else {
      els.zoomLabel.textContent = `${state.pdfZoom}%`;
    }
  }

  function applyBookFrameTransform() {
    if (state.mode !== "flip" || state.pdfZoom <= 100) {
      state.panX = 0;
      state.panY = 0;
      els.bookFrame.style.transform = state.pdfZoom !== 100 ? `scale(${state.pdfZoom / 100})` : "";
      els.bookFrame.classList.remove("zoom-pannable", "is-panning");
      return;
    }
    els.bookFrame.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.pdfZoom / 100})`;
    els.bookFrame.classList.add("zoom-pannable");
  }

  let panDrag = null;
  els.bookFrame.addEventListener("pointerdown", (e) => {
    if (state.mode !== "flip" || state.pdfZoom <= 100 || e.button !== 0) return;
    panDrag = { startX: e.clientX, startY: e.clientY, origX: state.panX, origY: state.panY };
    els.bookFrame.classList.add("is-panning");
    e.stopImmediatePropagation();
  }, true);
  window.addEventListener("pointermove", (e) => {
    if (!panDrag) return;
    state.panX = panDrag.origX + (e.clientX - panDrag.startX);
    state.panY = panDrag.origY + (e.clientY - panDrag.startY);
    applyBookFrameTransform();
  });
  window.addEventListener("pointerup", () => {
    if (!panDrag) return;
    panDrag = null;
    els.bookFrame.classList.remove("is-panning");
  });

  function adjustBookZoom(delta) {
    if (!state.book) return;
    if (state.book.type === "epub") {
      state.fontSize = Math.min(36, Math.max(12, state.fontSize + delta * 2));
      localStorage.setItem("reader_fontSize", String(state.fontSize));
      syncTypoUI();
    } else {
      state.pdfZoom = Math.min(250, Math.max(70, state.pdfZoom + delta * 15));
      if (state.mode === "flip") {
        applyBookFrameTransform();
        updateZoomLabel();
        return;
      }
    }
    updateZoomLabel();
    refreshCurrentView();
  }

  els.zoomInBtn.addEventListener("click", () => adjustBookZoom(1));
  els.zoomOutBtn.addEventListener("click", () => adjustBookZoom(-1));
  els.zoomLabel.addEventListener("click", () => {
    if (!state.book) return;
    if (state.book.type === "epub") {
      state.fontSize = 19;
      localStorage.setItem("reader_fontSize", "19");
      syncTypoUI();
    } else {
      state.pdfZoom = 100;
      state.panX = 0;
      state.panY = 0;
      applyBookFrameTransform();
    }
    updateZoomLabel();
    refreshCurrentView();
  });

  // Real-time Magnifying Glass Lens (works on both PDF canvas & EPUB DOM)
  let magCachedSource = null;
  let magCloneNode = null;

  function setMagnifier(on) {
    state.magnifierOn = on;
    document.body.classList.toggle("magnifier-active", on);
    els.magnifierBtn.classList.toggle("active-toggle", on);
    if (!on) {
      els.magnifierLens.hidden = true;
      magCachedSource = null;
      magCloneNode = null;
    }
  }

  els.magnifierBtn.addEventListener("click", () => setMagnifier(!state.magnifierOn));

  els.readerMain.addEventListener("mousemove", (e) => {
    if (!state.magnifierOn || !state.book) return;
    const lens = els.magnifierLens;
    const lensW = 300;
    const lensH = 160;
    const zoom = state.magnifierZoom;

    const target = document.elementFromPoint(e.clientX, e.clientY);
    const pdfWrap = target?.closest(".pdf-page-wrapper");
    const epubBox = target?.closest(".epub-page-box");
    const comicBox = target?.closest(".comic-page-box");

    if (!pdfWrap && !epubBox && !comicBox) {
      lens.hidden = true;
      return;
    }

    // Position lens nicely above or near cursor
    const left = Math.min(window.innerWidth - lensW - 10, Math.max(10, e.clientX - lensW / 2));
    const top = e.clientY > lensH + 34 ? e.clientY - lensH - 22 : e.clientY + 24;
    lens.style.left = `${left}px`;
    lens.style.top = `${top}px`;
    lens.hidden = false;

    if (comicBox) {
      const srcImg = comicBox.querySelector(".comic-page-img");
      if (!srcImg || !srcImg.naturalWidth) return;
      const rect = srcImg.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        lens.hidden = true;
        return;
      }
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      let outCanvas = lens.querySelector("canvas");
      if (!outCanvas) {
        lens.innerHTML = "";
        outCanvas = document.createElement("canvas");
        outCanvas.width = lensW * 2;
        outCanvas.height = lensH * 2;
        lens.appendChild(outCanvas);
        magCachedSource = null;
      }
      const ctx = outCanvas.getContext("2d");
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

      const srcW = (lensW / zoom) * (srcImg.naturalWidth / rect.width);
      const srcH = (lensH / zoom) * (srcImg.naturalHeight / rect.height);
      const sx = relX * srcImg.naturalWidth - srcW / 2;
      const sy = relY * srcImg.naturalHeight - srcH / 2;
      ctx.drawImage(srcImg, sx, sy, srcW, srcH, 0, 0, outCanvas.width, outCanvas.height);
    } else if (pdfWrap) {
      const srcCanvas = pdfWrap.querySelector("canvas");
      if (!srcCanvas) return;
      const rect = srcCanvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      let outCanvas = lens.querySelector("canvas");
      if (!outCanvas) {
        lens.innerHTML = "";
        outCanvas = document.createElement("canvas");
        outCanvas.width = lensW * 2;
        outCanvas.height = lensH * 2;
        lens.appendChild(outCanvas);
        magCachedSource = null;
      }
      outCanvas.style.filter = srcCanvas.style.filter || "";
      const ctx = outCanvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);

      const srcW = (lensW / zoom) * (srcCanvas.width / rect.width);
      const srcH = (lensH / zoom) * (srcCanvas.height / rect.height);
      const sx = relX * srcCanvas.width - srcW / 2;
      const sy = relY * srcCanvas.height - srcH / 2;
      ctx.drawImage(srcCanvas, sx, sy, srcW, srcH, 0, 0, outCanvas.width, outCanvas.height);
    } else if (epubBox) {
      const rect = epubBox.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      if (magCachedSource !== epubBox) {
        magCachedSource = epubBox;
        lens.innerHTML = "";
        const clone = epubBox.cloneNode(true);
        clone.style.position = "absolute";
        clone.style.left = "0";
        clone.style.top = "0";
        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
        clone.style.transformOrigin = "0 0";
        lens.appendChild(clone);
        magCloneNode = clone;
      }
      if (magCloneNode) {
        const tx = lensW / 2 - relX * zoom;
        const ty = lensH / 2 - relY * zoom;
        magCloneNode.style.transform = `translate(${tx}px, ${ty}px) scale(${zoom})`;
      }
    }
  });

  els.readerMain.addEventListener("mouseleave", () => {
    if (state.magnifierOn) els.magnifierLens.hidden = true;
  });

  // PDF Auto-Crop, TTS, Stats, Shortcuts
  els.pdfCropBtn.addEventListener("click", () => {
    state.autoCrop = !state.autoCrop;
    localStorage.setItem("reader_autoCrop", String(state.autoCrop));
    els.pdfCropBtn.classList.toggle("active-toggle", state.autoCrop);
    refreshCurrentView();
  });

  els.ttsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.ttsPanel.hidden = !els.ttsPanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.ttsPanel.hidden && !els.ttsPanel.contains(e.target) && e.target !== els.ttsBtn) {
      els.ttsPanel.hidden = true;
    }
  });
  els.ttsPlayBtn.addEventListener("click", () => {
    if (state.ttsPlaying) stopTts();
    else speakCurrentPage();
  });
  els.ttsStopBtn.addEventListener("click", stopTts);
  els.ttsRateSlider.value = String(state.ttsRate);
  els.ttsRateVal.textContent = state.ttsRate.toFixed(1);
  els.ttsRateSlider.addEventListener("input", () => {
    state.ttsRate = parseFloat(els.ttsRateSlider.value);
    els.ttsRateVal.textContent = state.ttsRate.toFixed(1);
    localStorage.setItem("reader_ttsRate", String(state.ttsRate));
    if (state.ttsPlaying) speakCurrentPage();
  });

  els.statsBtn.addEventListener("click", async () => {
    await renderStatsModal();
    els.statsModal.hidden = false;
  });
  els.closeStatsBtn.addEventListener("click", () => { els.statsModal.hidden = true; });

  els.shortcutsBtn.addEventListener("click", () => { els.shortcutsModal.hidden = false; });
  els.closeShortcutsBtn.addEventListener("click", () => { els.shortcutsModal.hidden = true; });

  els.restoreInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      for (const bm of data.booksMeta || []) {
        const patch = {
          categories: bm.categories || [],
          lastPage: bm.lastPage || 0,
          status: bm.status || "",
          lastOpened: bm.lastOpened || Date.now(),
        };
        if (bm.title) patch.title = bm.title;
        if (typeof bm.customOrder === "number") patch.customOrder = bm.customOrder;
        await ReaderStorage.updateBookMeta(bm.id, patch);
      }
      for (const sm of data.seriesMeta || []) {
        await ReaderStorage.saveSeriesMeta(sm);
      }
      for (const ann of data.annotations || []) {
        await ReaderStorage.saveAnnotation(ann);
      }
      if (Array.isArray(data.customGenres)) {
        state.customGenres = [...new Set([...state.customGenres, ...data.customGenres])];
        localStorage.setItem("reader_customGenres", JSON.stringify(state.customGenres));
      }
      await renderBookshelf();
      alert("تمت استعادة النسخة الاحتياطية بنجاح!");
    } catch {
      alert("ملف النسخة الاحتياطية غير صالح.");
    }
    e.target.value = "";
  });

  // Server Auto-Shutdown Heartbeat (Desktop/Browser only, skipped on Android)
  if (!window.ShimiPlatform?.isAndroid?.()) {
    function sendPing() {
      fetch("/api/ping", { cache: "no-store" }).catch(() => {});
    }
    sendPing();
    setInterval(sendPing, 10000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) sendPing();
    });
    window.addEventListener("pagehide", () => {
      navigator.sendBeacon?.("/api/bye");
    });
  }

  els.modeScrollBtn.addEventListener("click", () => setMode("scroll"));
  els.modeFlipBtn.addEventListener("click", () => setMode("flip"));
  if (els.modeWebtoonBtn) els.modeWebtoonBtn.addEventListener("click", () => setMode("webtoon"));
  els.spreadSelect.addEventListener("change", () => {
    state.spreadPref = els.spreadSelect.value;
    localStorage.setItem("reader_spread", state.spreadPref);
    refreshCurrentView();
  });
  els.flipDirSelect.addEventListener("change", () => {
    state.flipDir = els.flipDirSelect.value;
    localStorage.setItem("reader_flipDir", state.flipDir);
    refreshCurrentView();
  });

  els.soundBtn.addEventListener("click", () => {
    PaperSound.enabled = !PaperSound.enabled;
    localStorage.setItem("reader_sound", String(PaperSound.enabled));
    updateSoundBtn();
  });

  els.themeDots.forEach((dot) => dot.addEventListener("click", () => applyTheme(dot.dataset.theme)));
  els.dirSelect.addEventListener("change", () => {
    state.dirSetting = els.dirSelect.value;
    refreshCurrentView();
  });

  els.typoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    els.typoPanel.hidden = !els.typoPanel.hidden;
  });
  document.addEventListener("click", (e) => {
    if (!els.typoPanel.hidden && !els.typoPanel.contains(e.target) && e.target !== els.typoBtn) {
      els.typoPanel.hidden = true;
    }
  });

  els.fontFamilySelect.addEventListener("change", () => {
    state.fontFamily = els.fontFamilySelect.value;
    localStorage.setItem("reader_fontFamily", state.fontFamily);
    refreshCurrentView();
  });
  els.marginSelect.addEventListener("change", () => {
    state.margin = els.marginSelect.value;
    localStorage.setItem("reader_margin", state.margin);
    refreshCurrentView();
  });
  els.fontDecBtn.addEventListener("click", () => {
    state.fontSize = Math.max(13, state.fontSize - 2);
    localStorage.setItem("reader_fontSize", String(state.fontSize));
    syncTypoUI();
    refreshCurrentView();
  });
  els.fontIncBtn.addEventListener("click", () => {
    state.fontSize = Math.min(32, state.fontSize + 2);
    localStorage.setItem("reader_fontSize", String(state.fontSize));
    syncTypoUI();
    refreshCurrentView();
  });
  els.lineDecBtn.addEventListener("click", () => {
    state.lineHeight = Math.max(1.25, +(state.lineHeight - 0.15).toFixed(2));
    localStorage.setItem("reader_lineHeight", String(state.lineHeight));
    syncTypoUI();
    refreshCurrentView();
  });
  els.lineIncBtn.addEventListener("click", () => {
    state.lineHeight = Math.min(2.5, +(state.lineHeight + 0.15).toFixed(2));
    localStorage.setItem("reader_lineHeight", String(state.lineHeight));
    syncTypoUI();
    refreshCurrentView();
  });

  els.tocBtn.addEventListener("click", () => openDrawer(els.tocDrawer));
  els.searchBtn.addEventListener("click", () => {
    openDrawer(els.searchDrawer);
    setTimeout(() => els.searchInput.focus(), 120);
  });
  els.notesBtn.addEventListener("click", () => openDrawer(els.notesDrawer));
  els.drawerBackdrop.addEventListener("click", closeAllDrawers);
  document.querySelectorAll(".close-drawer").forEach((b) => b.addEventListener("click", closeAllDrawers));

  els.bookmarkPageBtn.addEventListener("click", async () => {
    if (!state.book || !state.bookId) return;
    const existing = state.annotations.find((a) => a.type === "bookmark" && a.pageIndex === state.currentPage);
    if (existing) {
      await ReaderStorage.deleteAnnotation(existing.id);
      state.annotations = state.annotations.filter((a) => a.id !== existing.id);
    } else {
      const bm = {
        id: `bm_${Date.now()}`,
        bookId: state.bookId,
        type: "bookmark",
        pageIndex: state.currentPage,
        createdAt: Date.now(),
      };
      await ReaderStorage.saveAnnotation(bm);
      state.annotations.push(bm);
    }
    renderNotesList();
    updatePageIndicators();
  });

  els.exportNotesBtn.addEventListener("click", async () => {
    if (!state.book || !state.annotations.length) return;
    const lines = [`# ملاحظات وعلامات: ${state.book.title}`, ""];
    for (const ann of [...state.annotations].sort((a, b) => a.pageIndex - b.pageIndex)) {
      if (ann.type === "bookmark") lines.push(`- 🔖 صفحة ${ann.pageIndex + 1}`);
      else {
        lines.push(`- **صفحة ${ann.pageIndex + 1}**: "${ann.text}"`);
        if (ann.note) lines.push(`  - ملاحظة: ${ann.note}`);
      }
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const safeName = `${(state.book.title || "book").replace(/[\x5c/:*?<>|\x22]+/g, "_").slice(0, 60)}_notes.md`;
    if (window.ShimiPlatform?.isAndroid?.()) {
      await saveConvertedBlobNative(blob, safeName);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = safeName;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  async function runBookSearch() {
    if (!state.book) return;
    const q = els.searchInput.value.trim();
    if (!q) return;
    els.searchStatus.textContent = L("جاري البحث...", "Searching...");
    els.searchResults.innerHTML = "";

    const results = await state.book.search(q, (done, total) => {
      els.searchStatus.textContent = L(`جاري البحث... (${done} / ${total})`, `Searching... (${done} / ${total})`);
    });

    els.searchStatus.textContent = results.length
      ? L(`تم العثور على ${results.length} نتيجة`, `Found ${results.length} results`)
      : L("لم يتم العثور على نتائج.", "No results found.");
    for (const r of results) {
      const li = document.createElement("li");
      li.className = "drawer-item";
      li.innerHTML = `<span>${r.snippet}</span><span class="item-page">${r.pageIndex + 1}</span>`;
      li.addEventListener("click", () => {
        closeAllDrawers();
        goToPage(r.pageIndex);
      });
      els.searchResults.appendChild(li);
    }
  }
  els.runSearchBtn.addEventListener("click", runBookSearch);
  els.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runBookSearch();
  });

  els.thumbsBtn.addEventListener("click", toggleThumbnails);
  els.pageInput.addEventListener("change", () => {
    const num = parseInt(els.pageInput.value, 10);
    if (Number.isFinite(num)) goToPage(num - 1);
  });
  els.progressSlider.addEventListener("input", () => {
    const num = parseInt(els.progressSlider.value, 10);
    if (Number.isFinite(num)) goToPage(num - 1);
  });
  let androidImmersiveOn = false;
  els.fullscreenBtn.addEventListener("click", () => {
    if (window.ShimiPlatform?.isAndroid?.()) {
      androidImmersiveOn = !androidImmersiveOn;
      window.ShimiPlatform.setImmersiveMode(androidImmersiveOn);
      els.fullscreenBtn.classList.toggle("active-toggle", androidImmersiveOn);
      return;
    }
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  els.flipPrevBtn.addEventListener("click", () => turnPage(getFlipDirection() === "rtl" ? 1 : -1));
  els.flipNextBtn.addEventListener("click", () => turnPage(getFlipDirection() === "rtl" ? -1 : 1));

  els.slotLeft.addEventListener("click", () => {
    if (state.mode !== "flip" || window.getSelection()?.toString().trim()) return;
    turnPage(getFlipDirection() === "rtl" ? 1 : -1);
  });
  els.slotRight.addEventListener("click", () => {
    if (state.mode !== "flip" || window.getSelection()?.toString().trim()) return;
    if (!state.isSpread) {
      turnPage(1);
      return;
    }
    turnPage(getFlipDirection() === "rtl" ? -1 : 1);
  });

  let wheelLock = false;
  els.flipViewport.addEventListener(
    "wheel",
    (e) => {
      if (state.mode !== "flip" || !state.book || wheelLock) return;
      if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      wheelLock = true;
      turnPage(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
      setTimeout(() => { wheelLock = false; }, 420);
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDrawers();
      els.categoryModal.hidden = true;
      els.statsModal.hidden = true;
      els.shortcutsModal.hidden = true;
      els.typoPanel.hidden = true;
      els.eyeCarePanel.hidden = true;
      els.ttsPanel.hidden = true;
      if (state.focusMode) {
        state.focusMode = false;
        document.body.classList.remove("focus-mode", "focus-reveal");
        els.focusModeBtn.classList.remove("active-toggle");
      }
      if (state.magnifierOn) setMagnifier(false);
      return;
    }
    if (!state.book || document.activeElement === els.pageInput || document.activeElement === els.searchInput || document.activeElement === els.librarySearchInput) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      openDrawer(els.searchDrawer);
      setTimeout(() => els.searchInput.focus(), 100);
      return;
    }
    if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      els.focusModeBtn.click();
      return;
    }
    if (e.key.toLowerCase() === "b") {
      e.preventDefault();
      els.bookmarkPageBtn.click();
      return;
    }
    if (e.key.toLowerCase() === "t") {
      e.preventDefault();
      if (state.ttsPlaying) stopTts();
      else speakCurrentPage();
      return;
    }
    if (e.key.toLowerCase() === "z") {
      e.preventDefault();
      setMagnifier(!state.magnifierOn);
      return;
    }
    if (e.key === "?") {
      els.shortcutsModal.hidden = !els.shortcutsModal.hidden;
      return;
    }
    if (e.key === "]" && state.nextVolumeRecord) {
      e.preventDefault();
      openStoredBook(state.nextVolumeRecord.id);
      return;
    }
    if (e.key === "[" && state.prevVolumeRecord) {
      e.preventDefault();
      openStoredBook(state.prevVolumeRecord.id);
      return;
    }

    const dir = getFlipDirection();
    if (state.mode === "flip") {
      if (e.key === "ArrowRight") { e.preventDefault(); turnPage(dir === "rtl" ? -1 : 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); turnPage(dir === "rtl" ? 1 : -1); }
      else if (e.key === "PageDown" || e.key === " ") { e.preventDefault(); turnPage(1); }
      else if (e.key === "PageUp") { e.preventDefault(); turnPage(-1); }
    } else {
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goToPage(state.currentPage + 1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goToPage(state.currentPage - 1); }
    }
  });

  let dragCounter = 0;
  window.addEventListener("dragenter", (e) => {
    if (draggedBookId || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    dragCounter++;
    els.dropOverlay.hidden = false;
  });
  window.addEventListener("dragover", (e) => {
    if (draggedBookId || !e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
  });
  window.addEventListener("dragleave", () => {
    if (draggedBookId) return;
    dragCounter--;
    if (dragCounter <= 0) { dragCounter = 0; els.dropOverlay.hidden = true; }
  });
  window.addEventListener("drop", (e) => {
    if (draggedBookId || !e.dataTransfer?.files?.length) return;
    e.preventDefault();
    dragCounter = 0;
    els.dropOverlay.hidden = true;
    const file = e.dataTransfer?.files?.[0];
    if (file) openNewFile(file);
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (state.book) refreshCurrentView(); }, 180);
  });

  // =========================================================
  // MOBILE BOTTOM SHEET, TOUCH GESTURES, FOLDABLE & ANDROID HOOKS
  // =========================================================
  function closeMobileSheet() {
    if (els.mobileMenuSheet) els.mobileMenuSheet.hidden = true;
    if (els.mobileSheetBackdrop) els.mobileSheetBackdrop.hidden = true;
  }

  function openMobileSheet() {
    if (!els.mobileMenuSheet || !els.mobileSheetGrid) return;
    els.mobileSheetGrid.innerHTML = "";
    const hasBook = Boolean(state.book);
    const items = [];

    if (hasBook) {
      items.push(
        { icon: "🔍+", label: L("تكبير", "Zoom In"), onClick: () => adjustBookZoom(1) },
        { icon: "🔍−", label: L("تصغير", "Zoom Out"), onClick: () => adjustBookZoom(-1) },
        { icon: "🔎", label: L("عدسة التكبير", "Magnifier"), active: state.magnifierOn, onClick: () => setMagnifier(!state.magnifierOn) },
        { icon: "☀️", label: L("راحة العين", "Eye Care"), onClick: () => { els.eyeCarePanel.hidden = false; } },
        { icon: "👁️", label: L("وضع التركيز", "Focus Mode"), active: state.focusMode, onClick: () => els.focusModeBtn.click() }
      );
      if (state.book.type === "pdf" || state.book.isComic) {
        items.push(
          { icon: "✂️", label: L("قص الهوامش", "Auto-Crop"), active: state.autoCrop, onClick: () => els.pdfCropBtn.click() },
          { icon: "📷", label: L("حفظ الصفحة", "Save Page"), onClick: () => els.exportPageBtn.click() }
        );
      }
      if (!state.book.isComic) {
        items.push({ icon: "🗣️", label: L("قراءة صوتية", "Read Aloud"), active: state.ttsPlaying, onClick: () => { els.ttsPanel.hidden = false; } });
      }
      items.push({
        icon: "⇄",
        label: L("اتجاه القراءة", "Direction"),
        onClick: () => {
          const order = ["auto", "rtl", "ltr"];
          const next = order[(order.indexOf(state.dirSetting) + 1) % order.length];
          state.dirSetting = next;
          els.dirSelect.value = next;
          refreshCurrentView();
        },
      });
    }

    items.push(
      {
        icon: "🎨",
        label: L("تغيير المظهر", "Cycle Theme"),
        onClick: () => {
          const themes = ["light", "sepia", "dark", "amoled"];
          applyTheme(themes[(themes.indexOf(state.theme) + 1) % themes.length]);
        },
      },
      { icon: "📊", label: L("الإحصائيات", "Stats"), onClick: () => els.statsBtn.click() },
      { icon: "⛶", label: L("ملء الشاشة", "Fullscreen"), onClick: () => els.fullscreenBtn.click() }
    );

    for (const it of items) {
      const btn = document.createElement("button");
      btn.className = `mobile-sheet-item ${it.active ? "active-toggle" : ""}`;
      btn.innerHTML = `<span class="ms-icon">${it.icon}</span><span>${it.label}</span>`;
      btn.addEventListener("click", () => {
        closeMobileSheet();
        it.onClick();
      });
      els.mobileSheetGrid.appendChild(btn);
    }
    els.mobileSheetBackdrop.hidden = false;
    els.mobileMenuSheet.hidden = false;
  }

  if (els.mobileMenuBtn) els.mobileMenuBtn.addEventListener("click", openMobileSheet);
  if (els.mobileSheetBackdrop) els.mobileSheetBackdrop.addEventListener("click", closeMobileSheet);

  // Touch Magnifier & Pinch-to-Zoom on readerMain
  let pinchStartDist = 0;
  let pinchStartZoom = 100;
  function updateMagnifierAt(clientX, clientY) {
    if (!state.magnifierOn || !state.book) return;
    els.readerMain.dispatchEvent(new MouseEvent("mousemove", { clientX, clientY, bubbles: false }));
  }

  els.readerMain.addEventListener("touchstart", (e) => {
    if (!state.book) return;
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist = Math.hypot(dx, dy);
      pinchStartZoom = state.book.type === "epub" ? state.fontSize : state.pdfZoom;
    } else if (e.touches.length === 1 && state.magnifierOn) {
      updateMagnifierAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  els.readerMain.addEventListener("touchmove", (e) => {
    if (!state.book) return;
    if (e.touches.length === 2 && pinchStartDist > 0) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const scale = Math.hypot(dx, dy) / pinchStartDist;
      if (state.book.type !== "epub") {
        state.pdfZoom = Math.min(250, Math.max(70, Math.round(pinchStartZoom * scale)));
        if (state.mode === "flip") applyBookFrameTransform();
        updateZoomLabel();
      }
    } else if (e.touches.length === 1 && state.magnifierOn) {
      e.preventDefault();
      updateMagnifierAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  els.readerMain.addEventListener("touchend", (e) => {
    if (pinchStartDist > 0 && e.touches.length < 2) {
      pinchStartDist = 0;
      if (state.book && state.book.type !== "epub" && state.mode !== "flip") refreshCurrentView();
    }
    if (state.magnifierOn && e.touches.length === 0) {
      els.magnifierLens.hidden = true;
    }
  });

  // Foldable Device Posture Support (Galaxy Z Fold / Pixel Fold / Dual-Screen)
  window.onFoldStateChange = function (info) {
    if (!info) return;
    const posture = info.posture || "flat";
    const hingeW = Number(info.hingeWidth || 0);
    document.body.classList.remove("fold-book-posture", "fold-tabletop-posture", "fold-folded");
    if (posture === "book") {
      document.body.classList.add("fold-book-posture");
      document.documentElement.style.setProperty("--hinge-width", `${Math.max(24, hingeW)}px`);
      document.documentElement.style.setProperty("--hinge-gap", `${Math.max(0, Math.round(hingeW * 0.4))}px`);
      if (state.book && state.mode !== "flip") setMode("flip");
      else if (state.book) refreshCurrentView();
    } else if (posture === "tabletop") {
      document.body.classList.add("fold-tabletop-posture");
      if (state.book) refreshCurrentView();
    } else if (posture === "folded") {
      document.body.classList.add("fold-folded");
      if (state.book) refreshCurrentView();
    } else {
      document.documentElement.style.removeProperty("--hinge-width");
      document.documentElement.style.removeProperty("--hinge-gap");
      if (state.book) refreshCurrentView();
    }
  };

  // Android "Open With Shimi" External File Hook
  window.onOpenExternalFile = async function (fileInfo) {
    if (!fileInfo?.token || !fileInfo?.name) return;
    els.introModal.hidden = true;
    els.loadingText.textContent = L(`جاري فتح "${fileInfo.name}"...`, `Opening "${fileInfo.name}"...`);
    els.loadingOverlay.hidden = false;
    try {
      const buffer = await window.ShimiPlatform.readLocalFileBuffer(fileInfo.token);
      const id = `${fileInfo.name}_${fileInfo.size || buffer.byteLength}`;
      const existing = await ReaderStorage.getBook(id);
      const book = await BookEngine.loadBuffer(buffer, fileInfo.name);
      const coverDataUrl = existing?.coverDataUrl || (await book.getCoverDataUrl());
      await ReaderStorage.saveBook({
        id,
        fileName: fileInfo.name,
        title: existing?.title || book.title,
        type: book.type,
        folder: existing?.folder || "كتب فردية",
        categories: existing?.categories?.length ? existing.categories : (book.comicGenres?.length ? book.comicGenres : []),
        author: existing?.author || book.author || "",
        year: existing?.year || book.year || "",
        publisher: existing?.publisher || book.publisher || "",
        synopsis: existing?.synopsis || book.synopsis || "",
        buffer,
        coverDataUrl,
        totalPages: book.totalPages,
        lastPage: existing?.lastPage || 0,
        lastOpened: Date.now(),
      });
      await activateBook(book, id, existing?.lastPage || 0);
    } catch (err) {
      console.error(err);
      uiAlert(err?.message || L("تعذر فتح الملف.", "Failed to open file."));
    } finally {
      els.loadingOverlay.hidden = true;
    }
  };

  // Android Hardware / Gesture Back Button Handler
  window.__shimiHandleBack = function () {
    if (!els.customDialogModal?.hidden) { els.customDialogCancelBtn.click(); return true; }
    if (!els.mobileMenuSheet?.hidden) { closeMobileSheet(); return true; }
    if (!els.categoryModal.hidden) { els.categoryModal.hidden = true; return true; }
    if (!els.bookDetailsModal.hidden) { els.bookDetailsModal.hidden = true; return true; }
    if (!els.converterModal.hidden) { els.converterModal.hidden = true; return true; }
    if (!els.statsModal.hidden) { els.statsModal.hidden = true; return true; }
    if (!els.shortcutsModal.hidden) { els.shortcutsModal.hidden = true; return true; }
    if (els.tocDrawer.classList.contains("open") || els.searchDrawer.classList.contains("open") || els.notesDrawer.classList.contains("open")) {
      closeAllDrawers();
      return true;
    }
    if (state.focusMode) { els.focusModeBtn.click(); return true; }
    if (state.book) { showLibrary(); return true; }
    if (state.activeFolder !== "ALL") {
      state.activeFolder = "ALL";
      renderBookshelf();
      return true;
    }
    return false;
  };

  // Init
  if (window.ShimiPlatform?.isAndroid?.() && els.shortcutsBtn) {
    els.shortcutsBtn.hidden = true;
  }
  applyDeviceReadingConstraints();
  ReaderI18n.apply(ReaderI18n.lang);
  applyTheme(state.theme);
  applyEyeCare();
  updateSoundBtn();
  syncTypoUI();
  setMode(state.mode, true);
  renderBookshelf().then(() => autoSyncWatchedFolders(false));
  setInterval(() => autoSyncWatchedFolders(false), 15000);
  window.addEventListener("focus", () => autoSyncWatchedFolders(false));
})();
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
