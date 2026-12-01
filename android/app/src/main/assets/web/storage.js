<<<<<<< HEAD
/* IndexedDB Storage (Bookshelf, Series Meta, Progress, Bookmarks, Highlights/Notes) & Paper Sound */

const DB_NAME = "BookReaderProDB";
const DB_VERSION = 2;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("books")) {
        const store = db.createObjectStore("books", { keyPath: "id" });
        store.createIndex("lastOpened", "lastOpened", { unique: false });
      }
      if (!db.objectStoreNames.contains("annotations")) {
        const annStore = db.createObjectStore("annotations", { keyPath: "id" });
        annStore.createIndex("bookId", "bookId", { unique: false });
      }
      if (!db.objectStoreNames.contains("seriesMeta")) {
        db.createObjectStore("seriesMeta", { keyPath: "folderName" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const ReaderStorage = {
  async saveBook(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readwrite");
      tx.objectStore("books").put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAllBooks() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readonly");
      const req = tx.objectStore("books").getAll();
      req.onsuccess = () => {
        const list = (req.result || []).sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async getBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readonly");
      const req = tx.objectStore("books").get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },

  async updateBookMeta(id, patch) {
    const existing = await this.getBook(id);
    if (!existing) return;
    await this.saveBook({ ...existing, ...patch });
  },

  async deleteBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(["books", "annotations"], "readwrite");
      tx.objectStore("books").delete(id);
      const annIdx = tx.objectStore("annotations").index("bookId");
      const cursorReq = annIdx.openCursor(IDBKeyRange.only(id));
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAnnotations(bookId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readonly");
      const idx = tx.objectStore("annotations").index("bookId");
      const req = idx.getAll(IDBKeyRange.only(bookId));
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  },

  async getAllAnnotations() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readonly");
      const req = tx.objectStore("annotations").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  },

  async saveAnnotation(ann) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readwrite");
      tx.objectStore("annotations").put(ann);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async deleteAnnotation(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readwrite");
      tx.objectStore("annotations").delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAllSeriesMeta() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readonly");
      const req = tx.objectStore("seriesMeta").getAll();
      req.onsuccess = () => {
        const map = new Map();
        for (const item of req.result || []) map.set(item.folderName, item);
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async saveSeriesMeta(meta) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readwrite");
      tx.objectStore("seriesMeta").put(meta);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async deleteSeriesMeta(folderName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readwrite");
      tx.objectStore("seriesMeta").delete(folderName);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
};

/* Subtle offline Web Audio API paper-flip sound */
const PaperSound = {
  ctx: null,
  enabled: localStorage.getItem("reader_sound") !== "false",

  play() {
    if (!this.enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume();

      const duration = 0.14;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.sin((i / bufferSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.22;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.9, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
    } catch {
      // Ignore audio errors
    }
  },
};

window.ReaderStorage = ReaderStorage;
window.PaperSound = PaperSound;
=======
/* IndexedDB Storage (Bookshelf, Series Meta, Progress, Bookmarks, Highlights/Notes) & Paper Sound */

const DB_NAME = "BookReaderProDB";
const DB_VERSION = 2;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("books")) {
        const store = db.createObjectStore("books", { keyPath: "id" });
        store.createIndex("lastOpened", "lastOpened", { unique: false });
      }
      if (!db.objectStoreNames.contains("annotations")) {
        const annStore = db.createObjectStore("annotations", { keyPath: "id" });
        annStore.createIndex("bookId", "bookId", { unique: false });
      }
      if (!db.objectStoreNames.contains("seriesMeta")) {
        db.createObjectStore("seriesMeta", { keyPath: "folderName" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const ReaderStorage = {
  async saveBook(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readwrite");
      tx.objectStore("books").put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAllBooks() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readonly");
      const req = tx.objectStore("books").getAll();
      req.onsuccess = () => {
        const list = (req.result || []).sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async getBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("books", "readonly");
      const req = tx.objectStore("books").get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },

  async updateBookMeta(id, patch) {
    const existing = await this.getBook(id);
    if (!existing) return;
    await this.saveBook({ ...existing, ...patch });
  },

  async deleteBook(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(["books", "annotations"], "readwrite");
      tx.objectStore("books").delete(id);
      const annIdx = tx.objectStore("annotations").index("bookId");
      const cursorReq = annIdx.openCursor(IDBKeyRange.only(id));
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAnnotations(bookId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readonly");
      const idx = tx.objectStore("annotations").index("bookId");
      const req = idx.getAll(IDBKeyRange.only(bookId));
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  },

  async getAllAnnotations() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readonly");
      const req = tx.objectStore("annotations").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  },

  async saveAnnotation(ann) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readwrite");
      tx.objectStore("annotations").put(ann);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async deleteAnnotation(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("annotations", "readwrite");
      tx.objectStore("annotations").delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAllSeriesMeta() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readonly");
      const req = tx.objectStore("seriesMeta").getAll();
      req.onsuccess = () => {
        const map = new Map();
        for (const item of req.result || []) map.set(item.folderName, item);
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async saveSeriesMeta(meta) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readwrite");
      tx.objectStore("seriesMeta").put(meta);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async deleteSeriesMeta(folderName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("seriesMeta", "readwrite");
      tx.objectStore("seriesMeta").delete(folderName);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
};

/* Subtle offline Web Audio API paper-flip sound */
const PaperSound = {
  ctx: null,
  enabled: localStorage.getItem("reader_sound") !== "false",

  play() {
    if (!this.enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume();

      const duration = 0.14;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.sin((i / bufferSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.22;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.9, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
    } catch {
      // Ignore audio errors
    }
  },
};

window.ReaderStorage = ReaderStorage;
window.PaperSound = PaperSound;
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
