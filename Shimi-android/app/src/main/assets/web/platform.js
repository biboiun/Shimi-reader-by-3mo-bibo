/* Unified Platform Adapter (Windows/Web Server <-> Android Native Bridge) */

(function () {
  const isAndroid = () => Boolean(window.ShimiAndroid);

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    let binary = "";
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function base64ToArrayBuffer(b64) {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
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

    async readLocalFileBuffer(token) {
      if (isAndroid() && window.ShimiAndroid.readLocalFileBase64) {
        const res = await callNativeAsync("readLocalFileBase64", String(token));
        return base64ToArrayBuffer(res.base64 || "");
      }
      const resp = await fetch(`/api/local_file?token=${encodeURIComponent(token)}`);
      if (!resp.ok) throw new Error("Failed to read local file");
      return await resp.arrayBuffer();
    },

    async saveFile(outName, blob) {
      if (isAndroid() && window.ShimiAndroid.saveFileBase64) {
        const ab = await blob.arrayBuffer();
        const b64 = arrayBufferToBase64(ab);
        return await callNativeAsync("saveFileBase64", String(outName), b64, blob.type || "application/octet-stream");
      }
      const resp = await fetch(`/api/save_file?name=${encodeURIComponent(outName)}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: blob,
      });
      return await resp.json();
    },

    async openComicArchive(arrayBuffer, fileName) {
      if (isAndroid() && window.ShimiAndroid.openComicBase64) {
        const b64 = arrayBufferToBase64(arrayBuffer);
        return await callNativeAsync("openComicBase64", String(fileName), b64);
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
        try {
          window.ShimiAndroid.closeComic(String(sessionId));
        } catch {}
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
        try {
          window.ShimiAndroid.ttsStop();
        } catch {}
        return;
      }
      window.speechSynthesis?.cancel();
    },

    setKeepScreenOn(enabled) {
      if (isAndroid() && window.ShimiAndroid.setKeepScreenOn) {
        try {
          window.ShimiAndroid.setKeepScreenOn(Boolean(enabled));
        } catch {}
      }
    },

    setSystemTheme(theme) {
      if (isAndroid() && window.ShimiAndroid.setSystemTheme) {
        try {
          window.ShimiAndroid.setSystemTheme(String(theme || "sepia"));
        } catch {}
      }
    },
  };
})();
