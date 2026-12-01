<<<<<<< HEAD
/* Unified Platform Adapter (Windows/Web Server <-> Android Native Bridge) */

(function () {
  const isAndroid = () => Boolean(window.ShimiAndroid);

  function uint8ToBase64(bytes) {
    const chunkSize = 0x8000;
    let binary = "";
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  // Stream large binary payloads to Android in 1MB chunks to avoid OOM / Binder limits
  async function uploadBufferChunked(arrayBuffer) {
    const uploadId = window.ShimiAndroid.beginUpload();
    if (!uploadId) throw new Error("Failed to start native upload");
    const bytes = new Uint8Array(arrayBuffer);
    const CHUNK = 1024 * 1024; // 1 MB
    try {
      for (let offset = 0; offset < bytes.length; offset += CHUNK) {
        const slice = bytes.subarray(offset, Math.min(bytes.length, offset + CHUNK));
        const ok = window.ShimiAndroid.appendUploadChunk(uploadId, uint8ToBase64(slice));
        if (!ok) throw new Error("Failed to write upload chunk");
      }
      return uploadId;
    } catch (err) {
      try { window.ShimiAndroid.cancelUpload(uploadId); } catch {}
      throw err;
    }
  }

  // Callback registry for async native responses
  const pendingCallbacks = new Map();
  let cbCounter = 0;

  window.__shimiNativeResolve = function (cbId, ok, payloadJson) {
    const entry = pendingCallbacks.get(cbId);
    if (!entry) return;
    pendingCallbacks.delete(cbId);
    try {
      const data = typeof payloadJson === "string" ? JSON.parse(payloadJson) : payloadJson;
      if (ok) entry.resolve(data);
      else entry.reject(new Error(data?.error || "Native call failed"));
    } catch (e) {
      entry.reject(e);
    }
  };

  function callNativeAsync(fnName, ...args) {
    return new Promise((resolve, reject) => {
      const cbId = `cb_${++cbCounter}_${Date.now()}`;
      pendingCallbacks.set(cbId, { resolve, reject });
      try {
        window.ShimiAndroid[fnName](cbId, ...args);
      } catch (err) {
        pendingCallbacks.delete(cbId);
        reject(err);
      }
    });
  }

  // TTS completion hook from Android TextToSpeech
  let currentTtsEndCallback = null;
  window.__shimiNativeTtsDone = function () {
    if (typeof currentTtsEndCallback === "function") {
      const fn = currentTtsEndCallback;
      currentTtsEndCallback = null;
      fn();
    }
  };

  window.ShimiPlatform = {
    isAndroid,

    async pickFolder() {
      if (isAndroid() && window.ShimiAndroid.pickFolder) {
        return await callNativeAsync("pickFolder");
      }
      const resp = await fetch("/api/pick_folder", { method: "POST" });
      return await resp.json();
    },

    async scanFolders(folders) {
      if (isAndroid() && window.ShimiAndroid.scanFolders) {
        return await callNativeAsync("scanFolders", JSON.stringify(folders || []));
      }
      const resp = await fetch("/api/scan_folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folders: folders || [] }),
      });
      if (!resp.ok) return { ok: false, files: [] };
      return await resp.json();
    },

    // Zero-copy binary streaming from SAF URI via WebViewAssetLoader on Android
    async readLocalFileBuffer(token) {
      if (isAndroid()) {
        const resp = await fetch(`https://appassets.androidplatform.net/local-file?uri=${encodeURIComponent(String(token))}`);
        if (!resp.ok) throw new Error("Failed to read Android local file");
        return await resp.arrayBuffer();
      }
      const resp = await fetch(`/api/local_file?token=${encodeURIComponent(token)}`);
      if (!resp.ok) throw new Error("Failed to read local file");
      return await resp.arrayBuffer();
    },

    async saveFile(outName, blob) {
      if (isAndroid() && window.ShimiAndroid.beginUpload && window.ShimiAndroid.finishSaveUpload) {
        const ab = await blob.arrayBuffer();
        const uploadId = await uploadBufferChunked(ab);
        return await callNativeAsync("finishSaveUpload", uploadId, String(outName), blob.type || "application/octet-stream");
      }
      const resp = await fetch(`/api/save_file?name=${encodeURIComponent(outName)}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: blob,
      });
      return await resp.json();
    },

    async openComicArchive(arrayBuffer, fileName) {
      if (isAndroid() && window.ShimiAndroid.beginUpload && window.ShimiAndroid.finishComicUpload) {
        const uploadId = await uploadBufferChunked(arrayBuffer);
        return await callNativeAsync("finishComicUpload", uploadId, String(fileName));
      }
      const resp = await fetch(`/api/comic/open?name=${encodeURIComponent(fileName)}`, {
        method: "POST",
        body: arrayBuffer,
      });
      const data = await resp.json().catch(() => ({ ok: false, error: "تعذر قراءة رد الخادم." }));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
      }
      return data;
    },

    getComicPageUrl(sessionId, pageIndex) {
      if (isAndroid()) {
        return `https://appassets.androidplatform.net/comic-page?session=${encodeURIComponent(sessionId)}&index=${pageIndex}`;
      }
      return `/api/comic/page?session=${encodeURIComponent(sessionId)}&index=${pageIndex}`;
    },

    closeComicSession(sessionId) {
      if (!sessionId) return;
      if (isAndroid() && window.ShimiAndroid.closeComic) {
        try { window.ShimiAndroid.closeComic(String(sessionId)); } catch {}
        return;
      }
      fetch(`/api/comic/close?session=${encodeURIComponent(sessionId)}`, { method: "POST" }).catch(() => {});
    },

    async translateText(text, targetLang = "ar") {
      if (isAndroid() && window.ShimiAndroid.translateText) {
        return await callNativeAsync("translateText", String(text).slice(0, 3800), String(targetLang));
      }
      const resp = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: String(text).slice(0, 3800), tl: targetLang }),
      });
      return await resp.json();
    },

    async fetchGenres(query, bookType = "auto") {
      if (isAndroid() && window.ShimiAndroid.fetchGenres) {
        return await callNativeAsync("fetchGenres", String(query), String(bookType));
      }
      const resp = await fetch(`/api/fetch_genres?q=${encodeURIComponent(query)}&type=${encodeURIComponent(bookType)}`);
      return await resp.json();
    },

    openExternalUrl(url) {
      if (isAndroid() && window.ShimiAndroid.openUrl) {
        window.ShimiAndroid.openUrl(String(url));
        return;
      }
      fetch("/api/open_url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      }).catch(() => window.open(url, "_blank", "noopener"));
    },

    ttsSupported() {
      return (isAndroid() && Boolean(window.ShimiAndroid.ttsSpeak)) || Boolean(window.speechSynthesis);
    },

    ttsSpeak(text, lang, rate, onEnd) {
      if (isAndroid() && window.ShimiAndroid.ttsSpeak) {
        currentTtsEndCallback = onEnd || null;
        window.ShimiAndroid.ttsSpeak(String(text), String(lang || "ar-SA"), Number(rate || 1.0));
        return;
      }
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang || "ar-SA";
      utter.rate = rate || 1.0;
      utter.onend = () => {
        if (typeof onEnd === "function") onEnd();
      };
      window.speechSynthesis.speak(utter);
    },

    ttsStop() {
      currentTtsEndCallback = null;
      if (isAndroid() && window.ShimiAndroid.ttsStop) {
        try { window.ShimiAndroid.ttsStop(); } catch {}
        return;
      }
      window.speechSynthesis?.cancel();
    },

    setKeepScreenOn(enabled) {
      if (isAndroid() && window.ShimiAndroid.setKeepScreenOn) {
        try { window.ShimiAndroid.setKeepScreenOn(Boolean(enabled)); } catch {}
      }
    },

    setSystemTheme(theme) {
      if (isAndroid() && window.ShimiAndroid.setSystemTheme) {
        try { window.ShimiAndroid.setSystemTheme(String(theme || "sepia")); } catch {}
      }
    },

    setImmersiveMode(enabled) {
      if (isAndroid() && window.ShimiAndroid.setImmersiveMode) {
        try { window.ShimiAndroid.setImmersiveMode(Boolean(enabled)); } catch {}
      }
    },

    getDeviceType() {
      if (isAndroid() && window.ShimiAndroid.getDeviceType) {
        try { return String(window.ShimiAndroid.getDeviceType() || "phone"); } catch {}
      }
      return "desktop";
    },
  };
})();
=======
/* Unified Platform Adapter (Windows/Web Server <-> Android Native Bridge) */

(function () {
  const isAndroid = () => Boolean(window.ShimiAndroid);

  function uint8ToBase64(bytes) {
    const chunkSize = 0x8000;
    let binary = "";
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  // Stream large binary payloads to Android in 1MB chunks to avoid OOM / Binder limits
  async function uploadBufferChunked(arrayBuffer) {
    const uploadId = window.ShimiAndroid.beginUpload();
    if (!uploadId) throw new Error("Failed to start native upload");
    const bytes = new Uint8Array(arrayBuffer);
    const CHUNK = 1024 * 1024; // 1 MB
    try {
      for (let offset = 0; offset < bytes.length; offset += CHUNK) {
        const slice = bytes.subarray(offset, Math.min(bytes.length, offset + CHUNK));
        const ok = window.ShimiAndroid.appendUploadChunk(uploadId, uint8ToBase64(slice));
        if (!ok) throw new Error("Failed to write upload chunk");
      }
      return uploadId;
    } catch (err) {
      try { window.ShimiAndroid.cancelUpload(uploadId); } catch {}
      throw err;
    }
  }

  // Callback registry for async native responses
  const pendingCallbacks = new Map();
  let cbCounter = 0;

  window.__shimiNativeResolve = function (cbId, ok, payloadJson) {
    const entry = pendingCallbacks.get(cbId);
    if (!entry) return;
    pendingCallbacks.delete(cbId);
    try {
      const data = typeof payloadJson === "string" ? JSON.parse(payloadJson) : payloadJson;
      if (ok) entry.resolve(data);
      else entry.reject(new Error(data?.error || "Native call failed"));
    } catch (e) {
      entry.reject(e);
    }
  };

  function callNativeAsync(fnName, ...args) {
    return new Promise((resolve, reject) => {
      const cbId = `cb_${++cbCounter}_${Date.now()}`;
      pendingCallbacks.set(cbId, { resolve, reject });
      try {
        window.ShimiAndroid[fnName](cbId, ...args);
      } catch (err) {
        pendingCallbacks.delete(cbId);
        reject(err);
      }
    });
  }

  // TTS completion hook from Android TextToSpeech
  let currentTtsEndCallback = null;
  window.__shimiNativeTtsDone = function () {
    if (typeof currentTtsEndCallback === "function") {
      const fn = currentTtsEndCallback;
      currentTtsEndCallback = null;
      fn();
    }
  };

  window.ShimiPlatform = {
    isAndroid,

    async pickFolder() {
      if (isAndroid() && window.ShimiAndroid.pickFolder) {
        return await callNativeAsync("pickFolder");
      }
      const resp = await fetch("/api/pick_folder", { method: "POST" });
      return await resp.json();
    },

    async scanFolders(folders) {
      if (isAndroid() && window.ShimiAndroid.scanFolders) {
        return await callNativeAsync("scanFolders", JSON.stringify(folders || []));
      }
      const resp = await fetch("/api/scan_folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folders: folders || [] }),
      });
      if (!resp.ok) return { ok: false, files: [] };
      return await resp.json();
    },

    // Zero-copy binary streaming from SAF URI via WebViewAssetLoader on Android
    async readLocalFileBuffer(token) {
      if (isAndroid()) {
        const resp = await fetch(`https://appassets.androidplatform.net/local-file?uri=${encodeURIComponent(String(token))}`);
        if (!resp.ok) throw new Error("Failed to read Android local file");
        return await resp.arrayBuffer();
      }
      const resp = await fetch(`/api/local_file?token=${encodeURIComponent(token)}`);
      if (!resp.ok) throw new Error("Failed to read local file");
      return await resp.arrayBuffer();
    },

    async saveFile(outName, blob) {
      if (isAndroid() && window.ShimiAndroid.beginUpload && window.ShimiAndroid.finishSaveUpload) {
        const ab = await blob.arrayBuffer();
        const uploadId = await uploadBufferChunked(ab);
        return await callNativeAsync("finishSaveUpload", uploadId, String(outName), blob.type || "application/octet-stream");
      }
      const resp = await fetch(`/api/save_file?name=${encodeURIComponent(outName)}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: blob,
      });
      return await resp.json();
    },

    async openComicArchive(arrayBuffer, fileName) {
      if (isAndroid() && window.ShimiAndroid.beginUpload && window.ShimiAndroid.finishComicUpload) {
        const uploadId = await uploadBufferChunked(arrayBuffer);
        return await callNativeAsync("finishComicUpload", uploadId, String(fileName));
      }
      const resp = await fetch(`/api/comic/open?name=${encodeURIComponent(fileName)}`, {
        method: "POST",
        body: arrayBuffer,
      });
      const data = await resp.json().catch(() => ({ ok: false, error: "تعذر قراءة رد الخادم." }));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
      }
      return data;
    },

    getComicPageUrl(sessionId, pageIndex) {
      if (isAndroid()) {
        return `https://appassets.androidplatform.net/comic-page?session=${encodeURIComponent(sessionId)}&index=${pageIndex}`;
      }
      return `/api/comic/page?session=${encodeURIComponent(sessionId)}&index=${pageIndex}`;
    },

    closeComicSession(sessionId) {
      if (!sessionId) return;
      if (isAndroid() && window.ShimiAndroid.closeComic) {
        try { window.ShimiAndroid.closeComic(String(sessionId)); } catch {}
        return;
      }
      fetch(`/api/comic/close?session=${encodeURIComponent(sessionId)}`, { method: "POST" }).catch(() => {});
    },

    async translateText(text, targetLang = "ar") {
      if (isAndroid() && window.ShimiAndroid.translateText) {
        return await callNativeAsync("translateText", String(text).slice(0, 3800), String(targetLang));
      }
      const resp = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: String(text).slice(0, 3800), tl: targetLang }),
      });
      return await resp.json();
    },

    async fetchGenres(query, bookType = "auto") {
      if (isAndroid() && window.ShimiAndroid.fetchGenres) {
        return await callNativeAsync("fetchGenres", String(query), String(bookType));
      }
      const resp = await fetch(`/api/fetch_genres?q=${encodeURIComponent(query)}&type=${encodeURIComponent(bookType)}`);
      return await resp.json();
    },

    openExternalUrl(url) {
      if (isAndroid() && window.ShimiAndroid.openUrl) {
        window.ShimiAndroid.openUrl(String(url));
        return;
      }
      fetch("/api/open_url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      }).catch(() => window.open(url, "_blank", "noopener"));
    },

    ttsSupported() {
      return (isAndroid() && Boolean(window.ShimiAndroid.ttsSpeak)) || Boolean(window.speechSynthesis);
    },

    ttsSpeak(text, lang, rate, onEnd) {
      if (isAndroid() && window.ShimiAndroid.ttsSpeak) {
        currentTtsEndCallback = onEnd || null;
        window.ShimiAndroid.ttsSpeak(String(text), String(lang || "ar-SA"), Number(rate || 1.0));
        return;
      }
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang || "ar-SA";
      utter.rate = rate || 1.0;
      utter.onend = () => {
        if (typeof onEnd === "function") onEnd();
      };
      window.speechSynthesis.speak(utter);
    },

    ttsStop() {
      currentTtsEndCallback = null;
      if (isAndroid() && window.ShimiAndroid.ttsStop) {
        try { window.ShimiAndroid.ttsStop(); } catch {}
        return;
      }
      window.speechSynthesis?.cancel();
    },

    setKeepScreenOn(enabled) {
      if (isAndroid() && window.ShimiAndroid.setKeepScreenOn) {
        try { window.ShimiAndroid.setKeepScreenOn(Boolean(enabled)); } catch {}
      }
    },

    setSystemTheme(theme) {
      if (isAndroid() && window.ShimiAndroid.setSystemTheme) {
        try { window.ShimiAndroid.setSystemTheme(String(theme || "sepia")); } catch {}
      }
    },

    setImmersiveMode(enabled) {
      if (isAndroid() && window.ShimiAndroid.setImmersiveMode) {
        try { window.ShimiAndroid.setImmersiveMode(Boolean(enabled)); } catch {}
      }
    },
<<<<<<< HEAD

    getDeviceType() {
      if (isAndroid() && window.ShimiAndroid.getDeviceType) {
        try { return String(window.ShimiAndroid.getDeviceType() || "phone"); } catch {}
      }
      return "desktop";
    },
=======
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
  };
})();
>>>>>>> 1fd73bbb6375c5758f5f5af12329a501d63f8a8a
