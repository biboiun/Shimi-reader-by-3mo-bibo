<<<<<<< HEAD
/* Unified PDF & EPUB Book Engine (with TextLayer, Search, Covers, Typography, Highlights) */

if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js";
}

function resolvePath(baseDir, relativePath) {
  if (!relativePath) return "";
  const clean = relativePath.split("#")[0].split("?")[0];
  if (!baseDir) return clean.replace(/^\/+/, "");
  const stack = baseDir.split("/").filter(Boolean);
  for (const part of clean.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return stack.join("/");
}

function getDirName(path) {
  const idx = path.lastIndexOf("/");
  return idx === -1 ? "" : path.slice(0, idx);
}

function detectArabicRatio(text) {
  if (!text) return 0;
  const sample = text.slice(0, 3000);
  const arabicMatches = sample.match(/[\u0600-\u06FF]/g);
  const latinMatches = sample.match(/[A-Za-z]/g);
  const ar = arabicMatches ? arabicMatches.length : 0;
  const la = latinMatches ? latinMatches.length : 0;
  if (ar + la === 0) return 0;
  return ar / (ar + la);
}

function makeSnippet(text, index, len) {
  const start = Math.max(0, index - 40);
  const end = Math.min(text.length, index + len + 55);
  return (start > 0 ? "…" : "") + text.slice(start, end).replace(/\s+/g, " ").trim() + (end < text.length ? "…" : "");
}

function highlightTextInElement(rootEl, annotations, pageIndex) {
  const pageAnns = (annotations || []).filter((a) => a.type === "highlight" && a.pageIndex === pageIndex && a.text);
  if (!pageAnns.length) return;

  for (const ann of pageAnns) {
    const target = ann.text.trim();
    if (!target || target.length < 2) continue;

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes(target)) {
        nodes.push(n);
      }
    }
    for (const textNode of nodes) {
      const idx = textNode.nodeValue.indexOf(target);
      if (idx === -1) continue;
      const range = document.createRange();
      range.setStart(textNode, idx);
      range.setEnd(textNode, idx + target.length);
      const mark = document.createElement("mark");
      mark.className = `reader-highlight hl-${ann.color || "yellow"}`;
      mark.dataset.annId = ann.id;
      if (ann.note) mark.title = ann.note;
      try {
        range.surroundContents(mark);
        break;
      } catch {
        // Skip cross-element ranges gracefully
      }
    }
  }
}

/* =========================================================
   PDF BOOK ENGINE
   ========================================================= */
class PdfBook {
  constructor(pdfDoc, title, toc) {
    this.type = "pdf";
    this.pdfDoc = pdfDoc;
    this.title = title;
    this.totalPages = pdfDoc.numPages;
    this.toc = toc;
    this.defaultDirection = "ltr";
    this._textCache = new Map();
    this._canvasCache = new Map();
    this.blankOriginalIndices = new Set();
    this.hideBlanks = true;
    this.pageMap = Array.from({ length: pdfDoc.numPages }, (_, i) => i);
  }

  origPageIdx(viewIndex) {
    return this.pageMap[viewIndex] ?? viewIndex;
  }

  async detectBlankPages() {
    const blanks = new Set();
    const OPS = pdfjsLib.OPS || {};
    const paintOps = new Set([
      OPS.paintImageXObject,
      OPS.paintInlineImageXObject,
      OPS.paintImageMaskXObject,
      OPS.paintJpegXObject,
      OPS.stroke,
      OPS.fill,
      OPS.eoFill,
      OPS.fillStroke,
      OPS.eoFillStroke,
    ].filter(Boolean));

    for (let i = 0; i < this.pdfDoc.numPages; i++) {
      try {
        const page = await this.pdfDoc.getPage(i + 1);
        const content = await page.getTextContent();
        const hasText = content.items.some((it) => it.str && it.str.trim().length > 0);
        if (hasText) continue;

        const opList = await page.getOperatorList();
        const hasVisual = opList.fnArray.some((fn) => paintOps.has(fn));
        if (!hasVisual) blanks.add(i);
      } catch {
        // Skip errors
      }
    }
    this.blankOriginalIndices = blanks;
    this.setHideBlanks(this.hideBlanks);
    return blanks.size;
  }

  setHideBlanks(hide) {
    this.hideBlanks = hide;
    if (!hide || this.blankOriginalIndices.size === 0) {
      this.pageMap = Array.from({ length: this.pdfDoc.numPages }, (_, i) => i);
    } else {
      const filtered = [];
      for (let i = 0; i < this.pdfDoc.numPages; i++) {
        if (!this.blankOriginalIndices.has(i)) filtered.push(i);
      }
      this.pageMap = filtered.length ? filtered : Array.from({ length: this.pdfDoc.numPages }, (_, i) => i);
    }
    this.totalPages = this.pageMap.length;
    this._canvasCache.clear();
  }

  static async load(buffer, fileName = "book.pdf") {
    const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
    const pdfDoc = await loadingTask.promise;

    let title = fileName.replace(/\.pdf$/i, "");
    let author = "";
    let year = "";
    try {
      const meta = await pdfDoc.getMetadata();
      if (meta?.info?.Title && meta.info.Title.trim()) title = meta.info.Title.trim();
      if (meta?.info?.Author && meta.info.Author.trim()) author = meta.info.Author.trim();
      const dt = meta?.info?.CreationDate || "";
      const m = dt.match(/D:(\d{4})/);
      if (m) year = m[1];
    } catch {
      // Ignore
    }

    const toc = [];
    try {
      const outline = await pdfDoc.getOutline();
      if (outline && outline.length) {
        const walk = async (items, depth = 0) => {
          for (const item of items) {
            let pageIndex = 0;
            try {
              let dest = item.dest;
              if (typeof dest === "string") dest = await pdfDoc.getDestination(dest);
              if (Array.isArray(dest) && dest[0]) pageIndex = await pdfDoc.getPageIndex(dest[0]);
            } catch {
              pageIndex = 0;
            }
            toc.push({ title: `${"  ".repeat(depth)}${item.title || "قسم"}`, pageIndex });
            if (item.items?.length) await walk(item.items, depth + 1);
          }
        };
        await walk(outline);
      }
    } catch {
      // Ignore
    }

    const book = new PdfBook(pdfDoc, title, toc);
    book.author = author;
    book.year = year;
    book.publisher = "";
    book.synopsis = "";
    try {
      let textSample = "";
      const checkCount = Math.min(10, pdfDoc.numPages);
      for (let i = 1; i <= checkCount; i++) {
        const page = await pdfDoc.getPage(i);
        const content = await page.getTextContent();
        textSample += " " + content.items.map((it) => it.str).join(" ");
        if (textSample.trim().length >= 120) break;
      }
      if (detectArabicRatio(textSample) > 0.35 || detectArabicRatio(title + " " + fileName) > 0.3) {
        book.defaultDirection = "rtl";
      }
    } catch {
      if (detectArabicRatio(title + " " + fileName) > 0.3) {
        book.defaultDirection = "rtl";
      }
    }
    return book;
  }

  async getCoverDataUrl() {
    try {
      const page = await this.pdfDoc.getPage(1);
      const base = page.getViewport({ scale: 1 });
      const scale = 220 / base.width;
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      return canvas.toDataURL("image/jpeg", 0.78);
    } catch {
      return null;
    }
  }

  async exportPageBlob(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    const orig = this.origPageIdx(pageIndex);
    const page = await this.pdfDoc.getPage(orig + 1);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? { blob, ext: "png" } : null;
  }

  async renderThumbnail(pageIndex, canvas) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    const orig = this.origPageIdx(pageIndex);
    const page = await this.pdfDoc.getPage(orig + 1);
    const base = page.getViewport({ scale: 1 });
    const scale = 110 / base.width;
    const viewport = page.getViewport({ scale });
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
  }

  async preRender(pageIndex, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    const orig = this.origPageIdx(pageIndex);
    const availW = Math.max(120, opts.width - 16);
    const availH = Math.max(120, opts.height - 16);
    const cropFlag = opts.autoCrop ? 1 : 0;
    const key = `${orig}_${availW}x${availH}_${cropFlag}`;
    if (this._canvasCache.has(key)) return;

    const page = await this.pdfDoc.getPage(orig + 1);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(availW / baseViewport.width, availH / baseViewport.height);
    const maxDpr = window.ShimiPlatform?.isAndroid?.() ? 1.35 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    const viewport = page.getViewport({ scale: scale * dpr });
    const rawCanvas = document.createElement("canvas");
    rawCanvas.width = Math.floor(viewport.width);
    rawCanvas.height = Math.floor(viewport.height);
    const rawCtx = rawCanvas.getContext("2d", { alpha: false });
    rawCtx.fillStyle = "#ffffff";
    rawCtx.fillRect(0, 0, rawCanvas.width, rawCanvas.height);
    await page.render({ canvasContext: rawCtx, viewport }).promise;

    let finalCanvas = rawCanvas;
    let cssW = Math.floor(baseViewport.width * scale);
    let cssH = Math.floor(baseViewport.height * scale);

    if (opts.autoCrop) {
      const w = rawCanvas.width;
      const h = rawCanvas.height;
      const imgData = rawCtx.getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = 0, maxY = 0;
      const step = 3;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4;
          if (imgData[idx] < 242 || imgData[idx + 1] < 242 || imgData[idx + 2] < 242) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX > minX + 20 && maxY > minY + 20) {
        const padX = Math.floor((maxX - minX) * 0.03);
        const padY = Math.floor((maxY - minY) * 0.03);
        minX = Math.max(0, minX - padX);
        minY = Math.max(0, minY - padY);
        maxX = Math.min(w, maxX + padX);
        maxY = Math.min(h, maxY + padY);
        const cw = maxX - minX;
        const ch = maxY - minY;
        const fitScale = Math.min(availW / cw, availH / ch);
        cssW = Math.floor(cw * fitScale);
        cssH = Math.floor(ch * fitScale);

        const cropped = document.createElement("canvas");
        cropped.width = cw;
        cropped.height = ch;
        cropped.getContext("2d", { alpha: false }).drawImage(rawCanvas, minX, minY, cw, ch, 0, 0, cw, ch);
        finalCanvas = cropped;
      }
    }

    if (this._canvasCache.size >= 10) {
      const oldestKey = this._canvasCache.keys().next().value;
      this._canvasCache.delete(oldestKey);
    }
    this._canvasCache.set(key, { canvas: finalCanvas, cssW, cssH, scale });
  }

  async getPageText(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return "";
    const orig = this.origPageIdx(pageIndex);
    let text = this._textCache.get(orig);
    if (text === undefined) {
      const page = await this.pdfDoc.getPage(orig + 1);
      const content = await page.getTextContent();
      text = content.items.map((it) => it.str).join(" ");
      this._textCache.set(orig, text);
    }
    return text.trim();
  }

  async renderPage(pageIndex, containerEl, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = "";
      containerEl.classList.add("empty-page");
      return;
    }
    containerEl.classList.remove("empty-page");
    const renderToken = Symbol("pdfRender");
    containerEl._renderToken = renderToken;

    const orig = this.origPageIdx(pageIndex);
    const availW = Math.max(120, opts.width - 16);
    const availH = Math.max(120, opts.height - 16);
    const cropFlag = opts.autoCrop ? 1 : 0;
    const key = `${orig}_${availW}x${availH}_${cropFlag}`;

    if (!this._canvasCache.has(key)) {
      await this.preRender(pageIndex, opts);
    }
    if (containerEl._renderToken !== renderToken) return;

    const cached = this._canvasCache.get(key);
    const wrapper = document.createElement("div");
    wrapper.className = "pdf-page-wrapper";
    wrapper.dataset.pageIndex = String(pageIndex);
    wrapper.style.width = `${cached.cssW}px`;
    wrapper.style.height = `${cached.cssH}px`;

    // Clone canvas so same page can safely appear in flip-sheet and slot simultaneously
    const displayCanvas = document.createElement("canvas");
    displayCanvas.width = cached.canvas.width;
    displayCanvas.height = cached.canvas.height;
    displayCanvas.style.width = `${cached.cssW}px`;
    displayCanvas.style.height = `${cached.cssH}px`;
    displayCanvas.getContext("2d").drawImage(cached.canvas, 0, 0);

    if (opts.theme === "dark" || opts.theme === "amoled") {
      displayCanvas.style.filter = "invert(0.88) hue-rotate(180deg)";
    } else if (opts.theme === "sepia") {
      displayCanvas.style.filter = "sepia(0.16) brightness(0.98)";
    }

    wrapper.appendChild(displayCanvas);

    // Selectable TextLayer for copy & highlight
    if (!opts.skipTextLayer && pdfjsLib.renderTextLayer) {
      const textDiv = document.createElement("div");
      textDiv.className = "pdf-text-layer textLayer";
      textDiv.style.width = `${cached.cssW}px`;
      textDiv.style.height = `${cached.cssH}px`;
      wrapper.appendChild(textDiv);

      try {
        const page = await this.pdfDoc.getPage(orig + 1);
        if (containerEl._renderToken !== renderToken) return;
        const textViewport = page.getViewport({ scale: cached.scale });
        const textContent = await page.getTextContent();
        if (containerEl._renderToken !== renderToken) return;
        const task = pdfjsLib.renderTextLayer({
          textContentSource: textContent,
          container: textDiv,
          viewport: textViewport,
          textDivs: [],
        });
        await (task.promise || task);
        highlightTextInElement(textDiv, opts.annotations, pageIndex);
      } catch {
        // Text layer optional fallback
      }
    }

    if (containerEl._renderToken !== renderToken) return;
    containerEl.innerHTML = "";
    containerEl.appendChild(wrapper);
  }

  async search(query, onProgress) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (let i = 0; i < this.totalPages; i++) {
      const text = await this.getPageText(i);
      const lower = text.toLowerCase();
      let pos = lower.indexOf(q);
      if (pos !== -1) {
        results.push({ pageIndex: i, snippet: makeSnippet(text, pos, q.length) });
      }
      if (onProgress && i % 10 === 0) onProgress(i + 1, this.totalPages);
    }
    return results;
  }

  cleanup() {
    this._canvasCache.clear();
    this._textCache.clear();
    if (this.pdfDoc) {
      this.pdfDoc.destroy();
      this.pdfDoc = null;
    }
  }
}

/* =========================================================
   EPUB BOOK ENGINE
   ========================================================= */
class EpubBook {
  constructor(title, chapters, rawToc, defaultDirection, blobUrls, coverUrl) {
    this.type = "epub";
    this.title = title;
    this.chapters = chapters;
    this.rawToc = rawToc;
    this.defaultDirection = defaultDirection;
    this.blobUrls = blobUrls;
    this.coverUrl = coverUrl;
    this.pages = [];
    this.toc = [];
    this.totalPages = 0;
    this.layoutKey = "";
  }

  static async load(buffer, fileName = "book.epub") {
    const zip = await JSZip.loadAsync(buffer);
    const parser = new DOMParser();

    const containerFile = zip.file("META-INF/container.xml");
    if (!containerFile) throw new Error("ملف EPUB غير صالح: لم يتم العثور على container.xml");

    const containerXml = parser.parseFromString(await containerFile.async("text"), "application/xml");
    const opfPath = containerXml.querySelector("rootfile")?.getAttribute("full-path");
    if (!opfPath || !zip.file(opfPath)) throw new Error("ملف EPUB غير صالح: لم يتم العثور على ملف OPF");

    const opfDir = getDirName(opfPath);
    const opfXml = parser.parseFromString(await zip.file(opfPath).async("text"), "application/xml");

    const titleEl = opfXml.querySelector("metadata title, metadata dc\\:title");
    const title = titleEl?.textContent?.trim() || fileName.replace(/\.epub$/i, "");

    const authorEl = opfXml.querySelector("metadata creator, metadata dc\\:creator");
    const author = authorEl?.textContent?.trim() || "";

    const pubEl = opfXml.querySelector("metadata publisher, metadata dc\\:publisher");
    const publisher = pubEl?.textContent?.trim() || "";

    const dateEl = opfXml.querySelector("metadata date, metadata dc\\:date");
    const yearMatch = (dateEl?.textContent || "").match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : "";

    const descEl = opfXml.querySelector("metadata description, metadata dc\\:description");
    const synopsis = descEl?.textContent?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "";

    const langEl = opfXml.querySelector("metadata language, metadata dc\\:language");
    const lang = (langEl?.textContent || "").toLowerCase();

    const spineEl = opfXml.querySelector("spine");
    let defaultDirection = spineEl?.getAttribute("page-progression-direction") || "";
    if (!defaultDirection && lang.startsWith("ar")) defaultDirection = "rtl";

    const manifest = new Map();
    const blobUrls = [];
    for (const item of opfXml.querySelectorAll("manifest > item")) {
      const id = item.getAttribute("id");
      const href = item.getAttribute("href");
      const mediaType = item.getAttribute("media-type") || "";
      const properties = item.getAttribute("properties") || "";
      if (id && href) {
        manifest.set(id, { id, href: resolvePath(opfDir, decodeURIComponent(href)), mediaType, properties });
      }
    }

    const assetUrlMap = new Map();
    const assetUrlLowerMap = new Map();
    for (const item of manifest.values()) {
      if (item.mediaType.startsWith("image/")) {
        const entry = zip.file(item.href);
        if (entry) {
          const blob = await entry.async("blob");
          const url = URL.createObjectURL(new Blob([blob], { type: item.mediaType }));
          blobUrls.push(url);
          assetUrlMap.set(item.href, url);
          assetUrlLowerMap.set(item.href.toLowerCase(), url);
        }
      }
    }

    const lookupAsset = (resolvedPath) =>
      assetUrlMap.get(resolvedPath) || assetUrlLowerMap.get(resolvedPath.toLowerCase()) || null;

    // Find cover image if available
    let coverUrl = null;
    const coverMetaId = opfXml.querySelector('metadata meta[name="cover"]')?.getAttribute("content");
    const coverItem =
      (coverMetaId && manifest.get(coverMetaId)) ||
      Array.from(manifest.values()).find((m) => m.properties.includes("cover-image")) ||
      Array.from(manifest.values()).find((m) => m.mediaType.startsWith("image/") && m.id.toLowerCase().includes("cover"));
    if (coverItem && assetUrlMap.has(coverItem.href)) {
      coverUrl = assetUrlMap.get(coverItem.href);
    }

    const chapters = [];
    let combinedText = "";
    for (const itemref of opfXml.querySelectorAll("spine > itemref")) {
      const item = manifest.get(itemref.getAttribute("idref"));
      if (!item) continue;
      const entry = zip.file(item.href);
      if (!entry) continue;

      const rawHtml = await entry.async("text");
      const doc = parser.parseFromString(rawHtml, "text/html");
      const chapterDir = getDirName(item.href);

      doc.querySelectorAll("script").forEach((s) => s.remove());
      doc.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !src.startsWith("data:") && !src.startsWith("http")) {
          const resolved = resolvePath(chapterDir, decodeURIComponent(src));
          const assetUrl = lookupAsset(resolved);
          if (assetUrl) img.setAttribute("src", assetUrl);
        }
      });
      doc.querySelectorAll("svg").forEach((svg) => {
        const svgImg = svg.querySelector("image");
        if (svgImg && svg.querySelectorAll("path, rect, circle, polygon, text").length === 0) {
          const href = svgImg.getAttribute("xlink:href") || svgImg.getAttribute("href");
          let finalUrl = href;
          if (href && !href.startsWith("data:") && !href.startsWith("http") && !href.startsWith("blob:")) {
            const resolved = resolvePath(chapterDir, decodeURIComponent(href));
            finalUrl = lookupAsset(resolved) || href;
          }
          if (finalUrl) {
            const imgEl = doc.createElement("img");
            imgEl.setAttribute("src", finalUrl);
            imgEl.setAttribute("style", "max-width:100%;max-height:96%;width:auto;height:auto;display:block;margin:0 auto;object-fit:contain;");
            svg.replaceWith(imgEl);
            return;
          }
        }
      });
      doc.querySelectorAll("image").forEach((img) => {
        const href = img.getAttribute("xlink:href") || img.getAttribute("href");
        if (href && !href.startsWith("data:") && !href.startsWith("http") && !href.startsWith("blob:")) {
          const resolved = resolvePath(chapterDir, decodeURIComponent(href));
          const assetUrl = lookupAsset(resolved);
          if (assetUrl) {
            img.setAttribute("href", assetUrl);
            img.setAttribute("xlink:href", assetUrl);
          }
        }
      });

      const bodyHtml = doc.body ? doc.body.innerHTML : rawHtml;
      const plainText = doc.body?.textContent || "";
      combinedText += " " + plainText;
      chapters.push({ href: item.href, html: bodyHtml, text: plainText });
    }

    if (!defaultDirection) {
      defaultDirection =
        detectArabicRatio(combinedText) > 0.35 || detectArabicRatio(title + " " + fileName) > 0.3
          ? "rtl"
          : "ltr";
    }

    const rawToc = [];
    const navItem = Array.from(manifest.values()).find((m) => m.properties.split(/\s+/).includes("nav"));
    if (navItem && zip.file(navItem.href)) {
      const navDir = getDirName(navItem.href);
      const navDoc = parser.parseFromString(await zip.file(navItem.href).async("text"), "text/html");
      const navEl = navDoc.querySelector('nav[epub\\:type="toc"], nav[role="doc-toc"], nav');
      if (navEl) {
        navEl.querySelectorAll("a[href]").forEach((a) => {
          const text = a.textContent.trim();
          const href = resolvePath(navDir, decodeURIComponent(a.getAttribute("href")));
          if (text) rawToc.push({ title: text, href });
        });
      }
    } else {
      const ncxId = spineEl?.getAttribute("toc");
      const ncxItem =
        (ncxId && manifest.get(ncxId)) ||
        Array.from(manifest.values()).find((m) => m.mediaType === "application/x-dtbncx+xml");
      if (ncxItem && zip.file(ncxItem.href)) {
        const ncxDir = getDirName(ncxItem.href);
        const ncxDoc = parser.parseFromString(await zip.file(ncxItem.href).async("text"), "application/xml");
        ncxDoc.querySelectorAll("navPoint").forEach((np) => {
          const label = np.querySelector(":scope > navLabel > text")?.textContent?.trim();
          const src = np.querySelector(":scope > content")?.getAttribute("src");
          if (label && src) rawToc.push({ title: label, href: resolvePath(ncxDir, decodeURIComponent(src)) });
        });
      }
    }

    const epub = new EpubBook(title, chapters, rawToc, defaultDirection, blobUrls, coverUrl);
    epub.author = author;
    epub.year = year;
    epub.publisher = publisher;
    epub.synopsis = synopsis;
    return epub;
  }

  async getCoverDataUrl() {
    if (!this.coverUrl) return null;
    try {
      const resp = await fetch(this.coverUrl);
      const blob = await resp.blob();
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  }

  paginate(boxWidth, boxHeight, opts) {
    const padX = opts.margin === "wide" ? 84 : opts.margin === "narrow" ? 28 : 56;
    const padY = 52;
    const innerW = Math.max(180, Math.floor(boxWidth - padX));
    const innerH = Math.max(200, Math.floor(boxHeight - padY));
    const key = `${innerW}x${innerH}_${opts.fontSize}_${opts.lineHeight}_${opts.fontFamily}_${opts.direction}`;
    if (this.layoutKey === key && this.pages.length > 0) return;

    this.layoutKey = key;
    this.padX = padX;
    this.innerW = innerW;
    this.innerH = innerH;

    const measurer = document.createElement("div");
    measurer.className = "epub-columns-track";
    measurer.style.cssText = `
      position: fixed;
      left: -99999px;
      top: 0;
      visibility: hidden;
      width: ${innerW}px;
      height: ${innerH}px;
      column-width: ${innerW}px;
      column-gap: 0px;
      font-size: ${opts.fontSize}px;
      line-height: ${opts.lineHeight};
      font-family: ${opts.fontFamily};
      direction: ${opts.direction};
    `;
    document.body.appendChild(measurer);

    const pages = [];
    const chapterStartPage = new Map();

    for (let c = 0; c < this.chapters.length; c++) {
      chapterStartPage.set(this.chapters[c].href, pages.length);
      const ch = this.chapters[c];
      const hasText = Boolean(ch.text && ch.text.trim().length > 0);
      const hasMedia = /<(img|svg|canvas|video|hr|table)/i.test(ch.html);
      const hasContent = hasText || hasMedia;
      const isImageOnly = !hasText && /<(img|svg)/i.test(ch.html);

      if (isImageOnly) {
        const tmp = document.createElement("div");
        tmp.innerHTML = ch.html;
        const mediaNodes = Array.from(tmp.querySelectorAll("svg, img")).filter(
          (el) => el.tagName.toLowerCase() !== "img" || !el.closest("svg")
        );
        if (mediaNodes.length > 1) {
          for (let m = 0; m < mediaNodes.length; m++) {
            pages.push({
              chapterIndex: c,
              localPage: m,
              totalInChapter: mediaNodes.length,
              isBlank: false,
              isImageOnly: true,
              imageIndex: m,
            });
          }
        } else {
          pages.push({ chapterIndex: c, localPage: 0, totalInChapter: 1, isBlank: false, isImageOnly: true });
        }
      } else {
        measurer.innerHTML = ch.html;
        const totalCols = Math.max(1, Math.round(measurer.scrollWidth / innerW));
        for (let p = 0; p < totalCols; p++) {
          pages.push({ chapterIndex: c, localPage: p, totalInChapter: totalCols, isBlank: !hasContent, isImageOnly: false });
        }
      }
    }
    measurer.remove();

    this.allPages = pages;
    this.blankCount = pages.filter((p) => p.isBlank).length;
    this.hideBlanks = opts.hideBlanks !== false;
    this.setHideBlanks(this.hideBlanks, chapterStartPage);
  }

  setHideBlanks(hide, chapterStartPage) {
    this.hideBlanks = hide;
    const filtered = hide ? this.allPages.filter((p) => !p.isBlank) : this.allPages;
    this.pages = filtered.length ? filtered : this.allPages;
    this.totalPages = this.pages.length;

    if (chapterStartPage) {
      this._rawChapterStart = chapterStartPage;
    }
    this.toc = this.rawToc.map((entry) => {
      const chIdx = this.chapters.findIndex((c) => c.href === entry.href);
      const pageIdx = chIdx === -1 ? 0 : Math.max(0, this.pages.findIndex((p) => p.chapterIndex === chIdx));
      return { title: entry.title, pageIndex: pageIdx };
    });
  }

  async renderPage(pageIndex, containerEl, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = "";
      containerEl.classList.add("empty-page");
      return;
    }
    containerEl.classList.remove("empty-page");

    const pageInfo = this.pages[pageIndex];
    const chapter = this.chapters[pageInfo.chapterIndex];

    const box = document.createElement("div");
    box.className = "epub-page-box";
    box.dataset.pageIndex = String(pageIndex);
    box.style.paddingLeft = `${Math.floor(this.padX / 2)}px`;
    box.style.paddingRight = `${Math.floor(this.padX / 2)}px`;

    const viewport = document.createElement("div");
    viewport.className = "epub-page-viewport";

    if (pageInfo.isImageOnly) {
      viewport.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;";
      if (typeof pageInfo.imageIndex === "number") {
        const tmp = document.createElement("div");
        tmp.innerHTML = chapter.html;
        const mediaNodes = Array.from(tmp.querySelectorAll("svg, img")).filter(
          (el) => el.tagName.toLowerCase() !== "img" || !el.closest("svg")
        );
        const chosen = mediaNodes[pageInfo.imageIndex];
        if (chosen) viewport.appendChild(chosen.cloneNode(true));
        else viewport.innerHTML = chapter.html;
      } else {
        viewport.innerHTML = chapter.html;
      }
      viewport.querySelectorAll("img, svg").forEach((el) => {
        el.style.maxWidth = "100%";
        el.style.maxHeight = "100%";
        el.style.width = "auto";
        el.style.height = "auto";
        el.style.objectFit = "contain";
        el.style.margin = "0 auto";
      });
    } else {
      const track = document.createElement("div");
      track.className = "epub-columns-track";
      track.style.width = `${this.innerW}px`;
      track.style.height = `${this.innerH}px`;
      track.style.columnWidth = `${this.innerW}px`;
      track.style.fontSize = `${opts.fontSize}px`;
      track.style.lineHeight = String(opts.lineHeight);
      track.style.fontFamily = opts.fontFamily;
      track.style.direction = opts.direction;

      const shift = pageInfo.localPage * this.innerW;
      track.style.transform = opts.direction === "rtl" ? `translateX(${shift}px)` : `translateX(-${shift}px)`;
      track.innerHTML = chapter.html;

      highlightTextInElement(track, opts.annotations, pageIndex);
      viewport.appendChild(track);
    }

    const footer = document.createElement("div");
    footer.className = "page-number-footer";
    footer.textContent = `${pageIndex + 1} / ${this.totalPages}`;

    box.appendChild(viewport);
    box.appendChild(footer);

    containerEl.innerHTML = "";
    containerEl.appendChild(box);
  }

  async getPageText(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return "";
    const pageInfo = this.pages[pageIndex];
    const text = (this.chapters[pageInfo.chapterIndex]?.text || "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const total = Math.max(1, pageInfo.totalInChapter);
    const chunkLen = Math.ceil(text.length / total);
    const start = pageInfo.localPage * chunkLen;
    return text.slice(start, start + chunkLen).trim();
  }

  async search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (let c = 0; c < this.chapters.length; c++) {
      const text = this.chapters[c].text || "";
      const lower = text.toLowerCase();
      let idx = lower.indexOf(q);
      const chapterPages = this.pages
        .map((p, pageIdx) => ({ ...p, pageIdx }))
        .filter((p) => p.chapterIndex === c);
      if (!chapterPages.length) continue;

      while (idx !== -1) {
        const ratio = text.length > 0 ? idx / text.length : 0;
        const estLocal = Math.min(chapterPages.length - 1, Math.floor(ratio * chapterPages.length));
        results.push({
          pageIndex: chapterPages[estLocal].pageIdx,
          snippet: makeSnippet(text, idx, q.length),
        });
        idx = lower.indexOf(q, idx + q.length);
        if (results.length >= 80) return results;
      }
    }
    return results;
  }

  cleanup() {
    for (const url of this.blobUrls) {
      URL.revokeObjectURL(url);
    }
    this.blobUrls = [];
  }
}

/* =========================================================
   COMIC / MANGA BOOK ENGINE (CBR / CBZ)
   ========================================================= */
const COMIC_IMG_RE = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
const comicNaturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function isValidComicEntry(path) {
  if (!path) return false;
  const norm = path.replace(/\\/g, "/");
  const parts = norm.split("/").filter(Boolean);
  if (!parts.length) return false;
  for (const p of parts) {
    if (p === "__MACOSX" || p.startsWith(".")) return false;
  }
  const base = parts[parts.length - 1].toLowerCase();
  if (base === "thumbs.db" || base === "desktop.ini") return false;
  return COMIC_IMG_RE.test(base);
}

function guessImageMime(name) {
  const lower = (name || "").toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".bmp")) return "image/bmp";
  if (lower.endsWith(".avif")) return "image/avif";
  return "image/jpeg";
}

function detectComicDirection(fileName) {
  const s = fileName || "";
  if (/[\u0600-\u06FF\u3040-\u30FF\u4E00-\u9FFF]/.test(s)) return "rtl";
  if (/\b(manga|manhua|doujin|tankoubon|raws?|jp)\b/i.test(s)) return "rtl";
  return "ltr";
}

function parseComicInfoXml(xmlStr) {
  if (!xmlStr) return {};
  try {
    const doc = new DOMParser().parseFromString(xmlStr, "application/xml");
    const getTxt = (tag) => {
      const el = doc.getElementsByTagName(tag)[0];
      return el?.textContent?.trim() || "";
    };
    const title = getTxt("Title");
    const series = getTxt("Series");
    const number = getTxt("Number");
    const volume = getTxt("Volume");
    const writer = getTxt("Writer") || getTxt("Penciller") || getTxt("Author");
    const publisher = getTxt("Publisher");
    const year = getTxt("Year");
    const synopsis = getTxt("Summary");
    const genreRaw = getTxt("Genre");
    const genres = genreRaw ? genreRaw.split(/[,;/]+/).map((s) => s.trim()).filter(Boolean) : [];
    const mangaFlag = getTxt("Manga").toLowerCase();
    let direction = "";
    if (mangaFlag.includes("righttoleft") || mangaFlag === "yes") direction = "rtl";
    else if (mangaFlag === "no") direction = "ltr";

    let displayTitle = title;
    if (series && !title) {
      const suffix = number ? ` #${number}` : volume ? ` Vol.${volume}` : "";
      displayTitle = `${series}${suffix}`;
    } else if (series && title && !title.toLowerCase().includes(series.toLowerCase())) {
      displayTitle = `${series} - ${title}`;
    }

    return { title: displayTitle, series, author: writer, publisher, year, synopsis, genres, direction };
  } catch {
    return {};
  }
}

class ComicBook {
  constructor(opts) {
    this.type = opts.type; // "cbr" or "cbz"
    this.isComic = true;
    const meta = opts.meta || {};
    this.title = meta.title || opts.title;
    this.author = meta.author || "";
    this.publisher = meta.publisher || "";
    this.year = meta.year || "";
    this.synopsis = meta.synopsis || "";
    this.comicGenres = Array.isArray(meta.genres) ? meta.genres : [];
    this.totalPages = opts.pageCount;
    this.toc = [];
    this.defaultDirection = meta.direction || detectComicDirection(opts.fileName);
    this._mode = opts.mode; // "zip" or "server"
    this._zip = opts.zip || null;
    this._zipEntries = opts.zipEntries || [];
    this._sessionId = opts.sessionId || null;
    this._pageNames = opts.pageNames || [];
    this._urlCache = new Map();
    this._cropUrlCache = new Map();
    this._imgCache = new Map();
    this._metaCache = new Map();
    this._blobUrls = [];
  }

  static async load(arrayBuffer, fileName) {
    const ext = fileName.toLowerCase().endsWith(".cbz") ? "cbz" : "cbr";
    const title = fileName.replace(/\.(cbr|cbz)$/i, "");
    const bytes = new Uint8Array(arrayBuffer);
    const isZipMagic = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && (bytes[2] === 0x03 || bytes[2] === 0x05);

    // Fast in-browser path for ZIP-based CBZ or ZIP-disguised-as-CBR
    if (isZipMagic && window.JSZip) {
      try {
        const zip = await JSZip.loadAsync(arrayBuffer);
        const allFiles = Object.values(zip.files);
        const entries = allFiles
          .filter((f) => !f.dir && isValidComicEntry(f.name))
          .sort((a, b) => comicNaturalCollator.compare(a.name, b.name));
        let meta = {};
        const xmlEntry = allFiles.find((f) => !f.dir && f.name.split("/").pop().toLowerCase() === "comicinfo.xml");
        if (xmlEntry) {
          meta = parseComicInfoXml(await xmlEntry.async("text"));
        }
        if (entries.length > 0) {
          return new ComicBook({
            type: ext,
            title,
            fileName,
            mode: "zip",
            zip,
            zipEntries: entries,
            pageNames: entries.map((e) => e.name.split("/").pop()),
            pageCount: entries.length,
            meta,
          });
        }
      } catch {
        // Fall through to backend extractor
      }
    }

    // Backend / Native Archive Extractor for RAR4/RAR5/7z/CBR
    const data = window.ShimiPlatform
      ? await window.ShimiPlatform.openComicArchive(arrayBuffer, fileName)
      : await (async () => {
          const resp = await fetch(`/api/comic/open?name=${encodeURIComponent(fileName)}`, {
            method: "POST",
            body: arrayBuffer,
          });
          const j = await resp.json().catch(() => ({ ok: false, error: "تعذر قراءة رد الخادم." }));
          if (!resp.ok || !j.ok || !j.pageCount) throw new Error(j.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
          return j;
        })();
    if (!data || !data.ok || !data.pageCount) {
      throw new Error(data?.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
    }

    return new ComicBook({
      type: ext,
      title,
      fileName,
      mode: "server",
      sessionId: data.sessionId,
      pageNames: data.pages || [],
      pageCount: data.pageCount,
      meta: data.meta || {},
    });
  }

  async exportPageBlob(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._mode === "zip") {
      const entry = this._zipEntries[pageIndex];
      const ab = await entry.async("arraybuffer");
      const mime = guessImageMime(entry.name);
      const ext = (entry.name.match(/\.(jpe?g|png|webp|gif|bmp|avif)$/i)?.[1] || "jpg").toLowerCase();
      return { blob: new Blob([ab], { type: mime }), ext };
    }
    const url = await this._getPageUrl(pageIndex);
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const blob = await resp.blob();
    const pname = this._pageNames[pageIndex] || "page.jpg";
    const ext = (pname.match(/\.(jpe?g|png|webp|gif|bmp|avif)$/i)?.[1] || "jpg").toLowerCase();
    return { blob, ext };
  }

  async _getPageUrl(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._urlCache.has(pageIndex)) return this._urlCache.get(pageIndex);

    if (this._mode === "zip") {
      const entry = this._zipEntries[pageIndex];
      const ab = await entry.async("arraybuffer");
      const blob = new Blob([ab], { type: guessImageMime(entry.name) });
      const url = URL.createObjectURL(blob);
      this._blobUrls.push(url);
      this._urlCache.set(pageIndex, url);
      return url;
    } else {
      const url = window.ShimiPlatform
        ? window.ShimiPlatform.getComicPageUrl(this._sessionId, pageIndex)
        : `/api/comic/page?session=${encodeURIComponent(this._sessionId)}&index=${pageIndex}`;
      this._urlCache.set(pageIndex, url);
      return url;
    }
  }

  async _loadImage(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._imgCache.has(pageIndex)) return this._imgCache.get(pageIndex);

    const url = await this._getPageUrl(pageIndex);
    if (!url) return null;

    const img = new Image();
    img.decoding = "async";
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });

    const meta = {
      width: img.naturalWidth || 1,
      height: img.naturalHeight || 1,
      isWide: (img.naturalWidth || 1) > (img.naturalHeight || 1) * 1.15,
    };
    this._metaCache.set(pageIndex, meta);

    // Keep decoded Image cache bounded to avoid high RAM usage on huge volumes
    const maxCache = window.ShimiPlatform?.isAndroid?.() ? 14 : 24;
    if (this._imgCache.size >= maxCache) {
      const oldestKey = this._imgCache.keys().next().value;
      this._imgCache.delete(oldestKey);
    }
    this._imgCache.set(pageIndex, img);
    return img;
  }

  async ensurePageMeta(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._metaCache.has(pageIndex)) return this._metaCache.get(pageIndex);
    try {
      await this._loadImage(pageIndex);
      return this._metaCache.get(pageIndex) || null;
    } catch {
      return null;
    }
  }

  isWidePage(pageIndex) {
    return Boolean(this._metaCache.get(pageIndex)?.isWide);
  }

  async getCoverDataUrl() {
    try {
      const img = await this._loadImage(0);
      if (!img) return null;
      const targetW = 220;
      const scale = targetW / Math.max(1, img.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.8);
    } catch {
      return null;
    }
  }

  async renderThumbnail(pageIndex, canvas) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    try {
      const img = await this._loadImage(pageIndex);
      if (!img) return;
      const targetW = 110;
      const scale = targetW / Math.max(1, img.naturalWidth);
      canvas.width = targetW;
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    } catch {
      // Ignore thumbnail error
    }
  }

  async preRender(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    try {
      await this._loadImage(pageIndex);
    } catch {
      // Ignore preload errors
    }
  }

  async _getCroppedUrl(pageIndex) {
    if (this._cropUrlCache.has(pageIndex)) return this._cropUrlCache.get(pageIndex);
    const img = await this._loadImage(pageIndex);
    if (!img) return null;

    const nw = img.naturalWidth || 0;
    const nh = img.naturalHeight || 0;
    if (nw < 80 || nh < 80) return null;

    // Fast downsampled scan to find white or black uniform margins
    const maxScan = 640;
    const scale = Math.min(1, maxScan / Math.max(nw, nh));
    const sw = Math.max(1, Math.round(nw * scale));
    const sh = Math.max(1, Math.round(nh * scale));

    const scanCanvas = document.createElement("canvas");
    scanCanvas.width = sw;
    scanCanvas.height = sh;
    const sctx = scanCanvas.getContext("2d", { willReadFrequently: true });
    sctx.drawImage(img, 0, 0, sw, sh);
    const data = sctx.getImageData(0, 0, sw, sh).data;

    // Detect whether border is predominantly white or dark
    const cIdx = (x, y) => (y * sw + x) * 4;
    const corners = [cIdx(2, 2), cIdx(sw - 3, 2), cIdx(2, sh - 3), cIdx(sw - 3, sh - 3)];
    let avgLum = 0;
    for (const ci of corners) avgLum += (data[ci] + data[ci + 1] + data[ci + 2]) / 3;
    avgLum /= corners.length;
    const isLightBorder = avgLum >= 230;
    const isDarkBorder = avgLum <= 24;
    if (!isLightBorder && !isDarkBorder) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    let minX = sw, minY = sh, maxX = 0, maxY = 0;
    const step = 2;
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        const idx = (y * sw + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const isContent = isLightBorder
          ? (r < 238 || g < 238 || b < 238)
          : (r > 22 || g > 22 || b > 22);
        if (isContent) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX + 16 || maxY <= minY + 16) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    const padX = Math.max(2, Math.round((maxX - minX) * 0.015));
    const padY = Math.max(2, Math.round((maxY - minY) * 0.015));
    minX = Math.max(0, minX - padX);
    minY = Math.max(0, minY - padY);
    maxX = Math.min(sw, maxX + padX);
    maxY = Math.min(sh, maxY + padY);

    const cropRatioW = (maxX - minX) / sw;
    const cropRatioH = (maxY - minY) / sh;
    if (cropRatioW > 0.96 && cropRatioH > 0.96) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    const sx = Math.round(minX / scale);
    const sy = Math.round(minY / scale);
    const cw = Math.min(nw - sx, Math.max(1, Math.round((maxX - minX) / scale)));
    const ch = Math.min(nh - sy, Math.max(1, Math.round((maxY - minY) / scale)));

    const outCanvas = document.createElement("canvas");
    outCanvas.width = cw;
    outCanvas.height = ch;
    outCanvas.getContext("2d", { alpha: false }).drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);

    const blob = await new Promise((resolve) => outCanvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }
    const url = URL.createObjectURL(blob);
    this._blobUrls.push(url);
    this._cropUrlCache.set(pageIndex, url);
    return url;
  }

  async renderPage(pageIndex, containerEl, opts = {}) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = '<div class="empty-page-slot"></div>';
      return;
    }

    let url = await this._getPageUrl(pageIndex);
    if (!url) {
      containerEl.innerHTML = '<div class="empty-page-slot"></div>';
      return;
    }

    // Ensure metadata is populated for Smart Spread Detection
    await this._loadImage(pageIndex).catch(() => null);

    if (opts.autoCrop) {
      const croppedUrl = await this._getCroppedUrl(pageIndex).catch(() => null);
      if (croppedUrl) url = croppedUrl;
    }

    const box = document.createElement("div");
    box.className = opts.webtoon ? "comic-page-box comic-webtoon-box" : "comic-page-box";

    const img = document.createElement("img");
    img.className = "comic-page-img";
    img.src = url;
    img.alt = `Page ${pageIndex + 1}`;
    img.draggable = false;

    const footer = document.createElement("div");
    footer.className = "page-number-footer comic-page-footer";
    footer.textContent = `${pageIndex + 1} / ${this.totalPages}`;

    box.appendChild(img);
    box.appendChild(footer);

    containerEl.innerHTML = "";
    containerEl.appendChild(box);
  }

  async getPageText() {
    return "";
  }

  async search() {
    return [];
  }

  cleanup() {
    for (const url of this._blobUrls) {
      URL.revokeObjectURL(url);
    }
    this._blobUrls = [];
    this._urlCache.clear();
    this._cropUrlCache.clear();
    this._imgCache.clear();
    this._metaCache.clear();
    if (this._sessionId) {
      const sid = this._sessionId;
      this._sessionId = null;
      if (window.ShimiPlatform) window.ShimiPlatform.closeComicSession(sid);
      else fetch(`/api/comic/close?session=${encodeURIComponent(sid)}`, { method: "POST" }).catch(() => {});
    }
  }
}

window.BookEngine = {
  async loadBuffer(buffer, fileName) {
    const name = fileName.toLowerCase();
    if (name.endsWith(".pdf")) return await PdfBook.load(buffer, fileName);
    if (name.endsWith(".epub")) return await EpubBook.load(buffer, fileName);
    if (name.endsWith(".cbr") || name.endsWith(".cbz")) return await ComicBook.load(buffer, fileName);
    throw new Error("صيغة الملف غير مدعومة. يرجى اختيار ملف EPUB أو PDF أو CBR أو CBZ.");
  },
};
=======
/* Unified PDF & EPUB Book Engine (with TextLayer, Search, Covers, Typography, Highlights) */

if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js";
}

function resolvePath(baseDir, relativePath) {
  if (!relativePath) return "";
  const clean = relativePath.split("#")[0].split("?")[0];
  if (!baseDir) return clean.replace(/^\/+/, "");
  const stack = baseDir.split("/").filter(Boolean);
  for (const part of clean.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return stack.join("/");
}

function getDirName(path) {
  const idx = path.lastIndexOf("/");
  return idx === -1 ? "" : path.slice(0, idx);
}

function detectArabicRatio(text) {
  if (!text) return 0;
  const sample = text.slice(0, 3000);
  const arabicMatches = sample.match(/[\u0600-\u06FF]/g);
  const latinMatches = sample.match(/[A-Za-z]/g);
  const ar = arabicMatches ? arabicMatches.length : 0;
  const la = latinMatches ? latinMatches.length : 0;
  if (ar + la === 0) return 0;
  return ar / (ar + la);
}

function makeSnippet(text, index, len) {
  const start = Math.max(0, index - 40);
  const end = Math.min(text.length, index + len + 55);
  return (start > 0 ? "…" : "") + text.slice(start, end).replace(/\s+/g, " ").trim() + (end < text.length ? "…" : "");
}

function highlightTextInElement(rootEl, annotations, pageIndex) {
  const pageAnns = (annotations || []).filter((a) => a.type === "highlight" && a.pageIndex === pageIndex && a.text);
  if (!pageAnns.length) return;

  for (const ann of pageAnns) {
    const target = ann.text.trim();
    if (!target || target.length < 2) continue;

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes(target)) {
        nodes.push(n);
      }
    }
    for (const textNode of nodes) {
      const idx = textNode.nodeValue.indexOf(target);
      if (idx === -1) continue;
      const range = document.createRange();
      range.setStart(textNode, idx);
      range.setEnd(textNode, idx + target.length);
      const mark = document.createElement("mark");
      mark.className = `reader-highlight hl-${ann.color || "yellow"}`;
      mark.dataset.annId = ann.id;
      if (ann.note) mark.title = ann.note;
      try {
        range.surroundContents(mark);
        break;
      } catch {
        // Skip cross-element ranges gracefully
      }
    }
  }
}

/* =========================================================
   PDF BOOK ENGINE
   ========================================================= */
class PdfBook {
  constructor(pdfDoc, title, toc) {
    this.type = "pdf";
    this.pdfDoc = pdfDoc;
    this.title = title;
    this.totalPages = pdfDoc.numPages;
    this.toc = toc;
    this.defaultDirection = "ltr";
    this._textCache = new Map();
    this._canvasCache = new Map();
    this.blankOriginalIndices = new Set();
    this.hideBlanks = true;
    this.pageMap = Array.from({ length: pdfDoc.numPages }, (_, i) => i);
  }

  origPageIdx(viewIndex) {
    return this.pageMap[viewIndex] ?? viewIndex;
  }

  async detectBlankPages() {
    const blanks = new Set();
    const OPS = pdfjsLib.OPS || {};
    const paintOps = new Set([
      OPS.paintImageXObject,
      OPS.paintInlineImageXObject,
      OPS.paintImageMaskXObject,
      OPS.paintJpegXObject,
      OPS.stroke,
      OPS.fill,
      OPS.eoFill,
      OPS.fillStroke,
      OPS.eoFillStroke,
    ].filter(Boolean));

    for (let i = 0; i < this.pdfDoc.numPages; i++) {
      try {
        const page = await this.pdfDoc.getPage(i + 1);
        const content = await page.getTextContent();
        const hasText = content.items.some((it) => it.str && it.str.trim().length > 0);
        if (hasText) continue;

        const opList = await page.getOperatorList();
        const hasVisual = opList.fnArray.some((fn) => paintOps.has(fn));
        if (!hasVisual) blanks.add(i);
      } catch {
        // Skip errors
      }
    }
    this.blankOriginalIndices = blanks;
    this.setHideBlanks(this.hideBlanks);
    return blanks.size;
  }

  setHideBlanks(hide) {
    this.hideBlanks = hide;
    if (!hide || this.blankOriginalIndices.size === 0) {
      this.pageMap = Array.from({ length: this.pdfDoc.numPages }, (_, i) => i);
    } else {
      const filtered = [];
      for (let i = 0; i < this.pdfDoc.numPages; i++) {
        if (!this.blankOriginalIndices.has(i)) filtered.push(i);
      }
      this.pageMap = filtered.length ? filtered : Array.from({ length: this.pdfDoc.numPages }, (_, i) => i);
    }
    this.totalPages = this.pageMap.length;
    this._canvasCache.clear();
  }

  static async load(buffer, fileName = "book.pdf") {
    const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
    const pdfDoc = await loadingTask.promise;

    let title = fileName.replace(/\.pdf$/i, "");
    let author = "";
    let year = "";
    try {
      const meta = await pdfDoc.getMetadata();
      if (meta?.info?.Title && meta.info.Title.trim()) title = meta.info.Title.trim();
      if (meta?.info?.Author && meta.info.Author.trim()) author = meta.info.Author.trim();
      const dt = meta?.info?.CreationDate || "";
      const m = dt.match(/D:(\d{4})/);
      if (m) year = m[1];
    } catch {
      // Ignore
    }

    const toc = [];
    try {
      const outline = await pdfDoc.getOutline();
      if (outline && outline.length) {
        const walk = async (items, depth = 0) => {
          for (const item of items) {
            let pageIndex = 0;
            try {
              let dest = item.dest;
              if (typeof dest === "string") dest = await pdfDoc.getDestination(dest);
              if (Array.isArray(dest) && dest[0]) pageIndex = await pdfDoc.getPageIndex(dest[0]);
            } catch {
              pageIndex = 0;
            }
            toc.push({ title: `${"  ".repeat(depth)}${item.title || "قسم"}`, pageIndex });
            if (item.items?.length) await walk(item.items, depth + 1);
          }
        };
        await walk(outline);
      }
    } catch {
      // Ignore
    }

    const book = new PdfBook(pdfDoc, title, toc);
    book.author = author;
    book.year = year;
    book.publisher = "";
    book.synopsis = "";
    try {
      let textSample = "";
      const checkCount = Math.min(10, pdfDoc.numPages);
      for (let i = 1; i <= checkCount; i++) {
        const page = await pdfDoc.getPage(i);
        const content = await page.getTextContent();
        textSample += " " + content.items.map((it) => it.str).join(" ");
        if (textSample.trim().length >= 120) break;
      }
      if (detectArabicRatio(textSample) > 0.35 || detectArabicRatio(title + " " + fileName) > 0.3) {
        book.defaultDirection = "rtl";
      }
    } catch {
      if (detectArabicRatio(title + " " + fileName) > 0.3) {
        book.defaultDirection = "rtl";
      }
    }
    return book;
  }

  async getCoverDataUrl() {
    try {
      const page = await this.pdfDoc.getPage(1);
      const base = page.getViewport({ scale: 1 });
      const scale = 220 / base.width;
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      return canvas.toDataURL("image/jpeg", 0.78);
    } catch {
      return null;
    }
  }

  async exportPageBlob(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    const orig = this.origPageIdx(pageIndex);
    const page = await this.pdfDoc.getPage(orig + 1);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? { blob, ext: "png" } : null;
  }

  async renderThumbnail(pageIndex, canvas) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    const orig = this.origPageIdx(pageIndex);
    const page = await this.pdfDoc.getPage(orig + 1);
    const base = page.getViewport({ scale: 1 });
    const scale = 110 / base.width;
    const viewport = page.getViewport({ scale });
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
  }

  async preRender(pageIndex, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    const orig = this.origPageIdx(pageIndex);
    const availW = Math.max(120, opts.width - 16);
    const availH = Math.max(120, opts.height - 16);
    const cropFlag = opts.autoCrop ? 1 : 0;
    const key = `${orig}_${availW}x${availH}_${cropFlag}`;
    if (this._canvasCache.has(key)) return;

    const page = await this.pdfDoc.getPage(orig + 1);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(availW / baseViewport.width, availH / baseViewport.height);
    const maxDpr = window.ShimiPlatform?.isAndroid?.() ? 1.35 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    const viewport = page.getViewport({ scale: scale * dpr });
    const rawCanvas = document.createElement("canvas");
    rawCanvas.width = Math.floor(viewport.width);
    rawCanvas.height = Math.floor(viewport.height);
    const rawCtx = rawCanvas.getContext("2d", { alpha: false });
    rawCtx.fillStyle = "#ffffff";
    rawCtx.fillRect(0, 0, rawCanvas.width, rawCanvas.height);
    await page.render({ canvasContext: rawCtx, viewport }).promise;

    let finalCanvas = rawCanvas;
    let cssW = Math.floor(baseViewport.width * scale);
    let cssH = Math.floor(baseViewport.height * scale);

    if (opts.autoCrop) {
      const w = rawCanvas.width;
      const h = rawCanvas.height;
      const imgData = rawCtx.getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = 0, maxY = 0;
      const step = 3;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4;
          if (imgData[idx] < 242 || imgData[idx + 1] < 242 || imgData[idx + 2] < 242) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX > minX + 20 && maxY > minY + 20) {
        const padX = Math.floor((maxX - minX) * 0.03);
        const padY = Math.floor((maxY - minY) * 0.03);
        minX = Math.max(0, minX - padX);
        minY = Math.max(0, minY - padY);
        maxX = Math.min(w, maxX + padX);
        maxY = Math.min(h, maxY + padY);
        const cw = maxX - minX;
        const ch = maxY - minY;
        const fitScale = Math.min(availW / cw, availH / ch);
        cssW = Math.floor(cw * fitScale);
        cssH = Math.floor(ch * fitScale);

        const cropped = document.createElement("canvas");
        cropped.width = cw;
        cropped.height = ch;
        cropped.getContext("2d", { alpha: false }).drawImage(rawCanvas, minX, minY, cw, ch, 0, 0, cw, ch);
        finalCanvas = cropped;
      }
    }

    if (this._canvasCache.size >= 10) {
      const oldestKey = this._canvasCache.keys().next().value;
      this._canvasCache.delete(oldestKey);
    }
    this._canvasCache.set(key, { canvas: finalCanvas, cssW, cssH, scale });
  }

  async getPageText(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return "";
    const orig = this.origPageIdx(pageIndex);
    let text = this._textCache.get(orig);
    if (text === undefined) {
      const page = await this.pdfDoc.getPage(orig + 1);
      const content = await page.getTextContent();
      text = content.items.map((it) => it.str).join(" ");
      this._textCache.set(orig, text);
    }
    return text.trim();
  }

  async renderPage(pageIndex, containerEl, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = "";
      containerEl.classList.add("empty-page");
      return;
    }
    containerEl.classList.remove("empty-page");
    const renderToken = Symbol("pdfRender");
    containerEl._renderToken = renderToken;

    const orig = this.origPageIdx(pageIndex);
    const availW = Math.max(120, opts.width - 16);
    const availH = Math.max(120, opts.height - 16);
    const cropFlag = opts.autoCrop ? 1 : 0;
    const key = `${orig}_${availW}x${availH}_${cropFlag}`;

    if (!this._canvasCache.has(key)) {
      await this.preRender(pageIndex, opts);
    }
    if (containerEl._renderToken !== renderToken) return;

    const cached = this._canvasCache.get(key);
    const wrapper = document.createElement("div");
    wrapper.className = "pdf-page-wrapper";
    wrapper.dataset.pageIndex = String(pageIndex);
    wrapper.style.width = `${cached.cssW}px`;
    wrapper.style.height = `${cached.cssH}px`;

    // Clone canvas so same page can safely appear in flip-sheet and slot simultaneously
    const displayCanvas = document.createElement("canvas");
    displayCanvas.width = cached.canvas.width;
    displayCanvas.height = cached.canvas.height;
    displayCanvas.style.width = `${cached.cssW}px`;
    displayCanvas.style.height = `${cached.cssH}px`;
    displayCanvas.getContext("2d").drawImage(cached.canvas, 0, 0);

    if (opts.theme === "dark" || opts.theme === "amoled") {
      displayCanvas.style.filter = "invert(0.88) hue-rotate(180deg)";
    } else if (opts.theme === "sepia") {
      displayCanvas.style.filter = "sepia(0.16) brightness(0.98)";
    }

    wrapper.appendChild(displayCanvas);

    // Selectable TextLayer for copy & highlight
    if (!opts.skipTextLayer && pdfjsLib.renderTextLayer) {
      const textDiv = document.createElement("div");
      textDiv.className = "pdf-text-layer textLayer";
      textDiv.style.width = `${cached.cssW}px`;
      textDiv.style.height = `${cached.cssH}px`;
      wrapper.appendChild(textDiv);

      try {
        const page = await this.pdfDoc.getPage(orig + 1);
        if (containerEl._renderToken !== renderToken) return;
        const textViewport = page.getViewport({ scale: cached.scale });
        const textContent = await page.getTextContent();
        if (containerEl._renderToken !== renderToken) return;
        const task = pdfjsLib.renderTextLayer({
          textContentSource: textContent,
          container: textDiv,
          viewport: textViewport,
          textDivs: [],
        });
        await (task.promise || task);
        highlightTextInElement(textDiv, opts.annotations, pageIndex);
      } catch {
        // Text layer optional fallback
      }
    }

    if (containerEl._renderToken !== renderToken) return;
    containerEl.innerHTML = "";
    containerEl.appendChild(wrapper);
  }

  async search(query, onProgress) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (let i = 0; i < this.totalPages; i++) {
      const text = await this.getPageText(i);
      const lower = text.toLowerCase();
      let pos = lower.indexOf(q);
      if (pos !== -1) {
        results.push({ pageIndex: i, snippet: makeSnippet(text, pos, q.length) });
      }
      if (onProgress && i % 10 === 0) onProgress(i + 1, this.totalPages);
    }
    return results;
  }

  cleanup() {
    this._canvasCache.clear();
    this._textCache.clear();
    if (this.pdfDoc) {
      this.pdfDoc.destroy();
      this.pdfDoc = null;
    }
  }
}

/* =========================================================
   EPUB BOOK ENGINE
   ========================================================= */
class EpubBook {
  constructor(title, chapters, rawToc, defaultDirection, blobUrls, coverUrl) {
    this.type = "epub";
    this.title = title;
    this.chapters = chapters;
    this.rawToc = rawToc;
    this.defaultDirection = defaultDirection;
    this.blobUrls = blobUrls;
    this.coverUrl = coverUrl;
    this.pages = [];
    this.toc = [];
    this.totalPages = 0;
    this.layoutKey = "";
  }

  static async load(buffer, fileName = "book.epub") {
    const zip = await JSZip.loadAsync(buffer);
    const parser = new DOMParser();

    const containerFile = zip.file("META-INF/container.xml");
    if (!containerFile) throw new Error("ملف EPUB غير صالح: لم يتم العثور على container.xml");

    const containerXml = parser.parseFromString(await containerFile.async("text"), "application/xml");
    const opfPath = containerXml.querySelector("rootfile")?.getAttribute("full-path");
    if (!opfPath || !zip.file(opfPath)) throw new Error("ملف EPUB غير صالح: لم يتم العثور على ملف OPF");

    const opfDir = getDirName(opfPath);
    const opfXml = parser.parseFromString(await zip.file(opfPath).async("text"), "application/xml");

    const titleEl = opfXml.querySelector("metadata title, metadata dc\\:title");
    const title = titleEl?.textContent?.trim() || fileName.replace(/\.epub$/i, "");

    const authorEl = opfXml.querySelector("metadata creator, metadata dc\\:creator");
    const author = authorEl?.textContent?.trim() || "";

    const pubEl = opfXml.querySelector("metadata publisher, metadata dc\\:publisher");
    const publisher = pubEl?.textContent?.trim() || "";

    const dateEl = opfXml.querySelector("metadata date, metadata dc\\:date");
    const yearMatch = (dateEl?.textContent || "").match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : "";

    const descEl = opfXml.querySelector("metadata description, metadata dc\\:description");
    const synopsis = descEl?.textContent?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || "";

    const langEl = opfXml.querySelector("metadata language, metadata dc\\:language");
    const lang = (langEl?.textContent || "").toLowerCase();

    const spineEl = opfXml.querySelector("spine");
    let defaultDirection = spineEl?.getAttribute("page-progression-direction") || "";
    if (!defaultDirection && lang.startsWith("ar")) defaultDirection = "rtl";

    const manifest = new Map();
    const blobUrls = [];
    for (const item of opfXml.querySelectorAll("manifest > item")) {
      const id = item.getAttribute("id");
      const href = item.getAttribute("href");
      const mediaType = item.getAttribute("media-type") || "";
      const properties = item.getAttribute("properties") || "";
      if (id && href) {
        manifest.set(id, { id, href: resolvePath(opfDir, decodeURIComponent(href)), mediaType, properties });
      }
    }

    const assetUrlMap = new Map();
    const assetUrlLowerMap = new Map();
    for (const item of manifest.values()) {
      if (item.mediaType.startsWith("image/")) {
        const entry = zip.file(item.href);
        if (entry) {
          const blob = await entry.async("blob");
          const url = URL.createObjectURL(new Blob([blob], { type: item.mediaType }));
          blobUrls.push(url);
          assetUrlMap.set(item.href, url);
          assetUrlLowerMap.set(item.href.toLowerCase(), url);
        }
      }
    }

    const lookupAsset = (resolvedPath) =>
      assetUrlMap.get(resolvedPath) || assetUrlLowerMap.get(resolvedPath.toLowerCase()) || null;

    // Find cover image if available
    let coverUrl = null;
    const coverMetaId = opfXml.querySelector('metadata meta[name="cover"]')?.getAttribute("content");
    const coverItem =
      (coverMetaId && manifest.get(coverMetaId)) ||
      Array.from(manifest.values()).find((m) => m.properties.includes("cover-image")) ||
      Array.from(manifest.values()).find((m) => m.mediaType.startsWith("image/") && m.id.toLowerCase().includes("cover"));
    if (coverItem && assetUrlMap.has(coverItem.href)) {
      coverUrl = assetUrlMap.get(coverItem.href);
    }

    const chapters = [];
    let combinedText = "";
    for (const itemref of opfXml.querySelectorAll("spine > itemref")) {
      const item = manifest.get(itemref.getAttribute("idref"));
      if (!item) continue;
      const entry = zip.file(item.href);
      if (!entry) continue;

      const rawHtml = await entry.async("text");
      const doc = parser.parseFromString(rawHtml, "text/html");
      const chapterDir = getDirName(item.href);

      doc.querySelectorAll("script").forEach((s) => s.remove());
      doc.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !src.startsWith("data:") && !src.startsWith("http")) {
          const resolved = resolvePath(chapterDir, decodeURIComponent(src));
          const assetUrl = lookupAsset(resolved);
          if (assetUrl) img.setAttribute("src", assetUrl);
        }
      });
      doc.querySelectorAll("svg").forEach((svg) => {
        const svgImg = svg.querySelector("image");
        if (svgImg && svg.querySelectorAll("path, rect, circle, polygon, text").length === 0) {
          const href = svgImg.getAttribute("xlink:href") || svgImg.getAttribute("href");
          let finalUrl = href;
          if (href && !href.startsWith("data:") && !href.startsWith("http") && !href.startsWith("blob:")) {
            const resolved = resolvePath(chapterDir, decodeURIComponent(href));
            finalUrl = lookupAsset(resolved) || href;
          }
          if (finalUrl) {
            const imgEl = doc.createElement("img");
            imgEl.setAttribute("src", finalUrl);
            imgEl.setAttribute("style", "max-width:100%;max-height:96%;width:auto;height:auto;display:block;margin:0 auto;object-fit:contain;");
            svg.replaceWith(imgEl);
            return;
          }
        }
      });
      doc.querySelectorAll("image").forEach((img) => {
        const href = img.getAttribute("xlink:href") || img.getAttribute("href");
        if (href && !href.startsWith("data:") && !href.startsWith("http") && !href.startsWith("blob:")) {
          const resolved = resolvePath(chapterDir, decodeURIComponent(href));
          const assetUrl = lookupAsset(resolved);
          if (assetUrl) {
            img.setAttribute("href", assetUrl);
            img.setAttribute("xlink:href", assetUrl);
          }
        }
      });

      const bodyHtml = doc.body ? doc.body.innerHTML : rawHtml;
      const plainText = doc.body?.textContent || "";
      combinedText += " " + plainText;
      chapters.push({ href: item.href, html: bodyHtml, text: plainText });
    }

    if (!defaultDirection) {
      defaultDirection =
        detectArabicRatio(combinedText) > 0.35 || detectArabicRatio(title + " " + fileName) > 0.3
          ? "rtl"
          : "ltr";
    }

    const rawToc = [];
    const navItem = Array.from(manifest.values()).find((m) => m.properties.split(/\s+/).includes("nav"));
    if (navItem && zip.file(navItem.href)) {
      const navDir = getDirName(navItem.href);
      const navDoc = parser.parseFromString(await zip.file(navItem.href).async("text"), "text/html");
      const navEl = navDoc.querySelector('nav[epub\\:type="toc"], nav[role="doc-toc"], nav');
      if (navEl) {
        navEl.querySelectorAll("a[href]").forEach((a) => {
          const text = a.textContent.trim();
          const href = resolvePath(navDir, decodeURIComponent(a.getAttribute("href")));
          if (text) rawToc.push({ title: text, href });
        });
      }
    } else {
      const ncxId = spineEl?.getAttribute("toc");
      const ncxItem =
        (ncxId && manifest.get(ncxId)) ||
        Array.from(manifest.values()).find((m) => m.mediaType === "application/x-dtbncx+xml");
      if (ncxItem && zip.file(ncxItem.href)) {
        const ncxDir = getDirName(ncxItem.href);
        const ncxDoc = parser.parseFromString(await zip.file(ncxItem.href).async("text"), "application/xml");
        ncxDoc.querySelectorAll("navPoint").forEach((np) => {
          const label = np.querySelector(":scope > navLabel > text")?.textContent?.trim();
          const src = np.querySelector(":scope > content")?.getAttribute("src");
          if (label && src) rawToc.push({ title: label, href: resolvePath(ncxDir, decodeURIComponent(src)) });
        });
      }
    }

    const epub = new EpubBook(title, chapters, rawToc, defaultDirection, blobUrls, coverUrl);
    epub.author = author;
    epub.year = year;
    epub.publisher = publisher;
    epub.synopsis = synopsis;
    return epub;
  }

  async getCoverDataUrl() {
    if (!this.coverUrl) return null;
    try {
      const resp = await fetch(this.coverUrl);
      const blob = await resp.blob();
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    }
  }

  paginate(boxWidth, boxHeight, opts) {
    const padX = opts.margin === "wide" ? 84 : opts.margin === "narrow" ? 28 : 56;
    const padY = 52;
    const innerW = Math.max(180, Math.floor(boxWidth - padX));
    const innerH = Math.max(200, Math.floor(boxHeight - padY));
    const key = `${innerW}x${innerH}_${opts.fontSize}_${opts.lineHeight}_${opts.fontFamily}_${opts.direction}`;
    if (this.layoutKey === key && this.pages.length > 0) return;

    this.layoutKey = key;
    this.padX = padX;
    this.innerW = innerW;
    this.innerH = innerH;

    const measurer = document.createElement("div");
    measurer.className = "epub-columns-track";
    measurer.style.cssText = `
      position: fixed;
      left: -99999px;
      top: 0;
      visibility: hidden;
      width: ${innerW}px;
      height: ${innerH}px;
      column-width: ${innerW}px;
      column-gap: 0px;
      font-size: ${opts.fontSize}px;
      line-height: ${opts.lineHeight};
      font-family: ${opts.fontFamily};
      direction: ${opts.direction};
    `;
    document.body.appendChild(measurer);

    const pages = [];
    const chapterStartPage = new Map();

    for (let c = 0; c < this.chapters.length; c++) {
      chapterStartPage.set(this.chapters[c].href, pages.length);
      const ch = this.chapters[c];
      const hasText = Boolean(ch.text && ch.text.trim().length > 0);
      const hasMedia = /<(img|svg|canvas|video|hr|table)/i.test(ch.html);
      const hasContent = hasText || hasMedia;
      const isImageOnly = !hasText && /<(img|svg)/i.test(ch.html);

      if (isImageOnly) {
        const tmp = document.createElement("div");
        tmp.innerHTML = ch.html;
        const mediaNodes = Array.from(tmp.querySelectorAll("svg, img")).filter(
          (el) => el.tagName.toLowerCase() !== "img" || !el.closest("svg")
        );
        if (mediaNodes.length > 1) {
          for (let m = 0; m < mediaNodes.length; m++) {
            pages.push({
              chapterIndex: c,
              localPage: m,
              totalInChapter: mediaNodes.length,
              isBlank: false,
              isImageOnly: true,
              imageIndex: m,
            });
          }
        } else {
          pages.push({ chapterIndex: c, localPage: 0, totalInChapter: 1, isBlank: false, isImageOnly: true });
        }
      } else {
        measurer.innerHTML = ch.html;
        const totalCols = Math.max(1, Math.round(measurer.scrollWidth / innerW));
        for (let p = 0; p < totalCols; p++) {
          pages.push({ chapterIndex: c, localPage: p, totalInChapter: totalCols, isBlank: !hasContent, isImageOnly: false });
        }
      }
    }
    measurer.remove();

    this.allPages = pages;
    this.blankCount = pages.filter((p) => p.isBlank).length;
    this.hideBlanks = opts.hideBlanks !== false;
    this.setHideBlanks(this.hideBlanks, chapterStartPage);
  }

  setHideBlanks(hide, chapterStartPage) {
    this.hideBlanks = hide;
    const filtered = hide ? this.allPages.filter((p) => !p.isBlank) : this.allPages;
    this.pages = filtered.length ? filtered : this.allPages;
    this.totalPages = this.pages.length;

    if (chapterStartPage) {
      this._rawChapterStart = chapterStartPage;
    }
    this.toc = this.rawToc.map((entry) => {
      const chIdx = this.chapters.findIndex((c) => c.href === entry.href);
      const pageIdx = chIdx === -1 ? 0 : Math.max(0, this.pages.findIndex((p) => p.chapterIndex === chIdx));
      return { title: entry.title, pageIndex: pageIdx };
    });
  }

  async renderPage(pageIndex, containerEl, opts) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = "";
      containerEl.classList.add("empty-page");
      return;
    }
    containerEl.classList.remove("empty-page");

    const pageInfo = this.pages[pageIndex];
    const chapter = this.chapters[pageInfo.chapterIndex];

    const box = document.createElement("div");
    box.className = "epub-page-box";
    box.dataset.pageIndex = String(pageIndex);
    box.style.paddingLeft = `${Math.floor(this.padX / 2)}px`;
    box.style.paddingRight = `${Math.floor(this.padX / 2)}px`;

    const viewport = document.createElement("div");
    viewport.className = "epub-page-viewport";

    if (pageInfo.isImageOnly) {
      viewport.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;";
      if (typeof pageInfo.imageIndex === "number") {
        const tmp = document.createElement("div");
        tmp.innerHTML = chapter.html;
        const mediaNodes = Array.from(tmp.querySelectorAll("svg, img")).filter(
          (el) => el.tagName.toLowerCase() !== "img" || !el.closest("svg")
        );
        const chosen = mediaNodes[pageInfo.imageIndex];
        if (chosen) viewport.appendChild(chosen.cloneNode(true));
        else viewport.innerHTML = chapter.html;
      } else {
        viewport.innerHTML = chapter.html;
      }
      viewport.querySelectorAll("img, svg").forEach((el) => {
        el.style.maxWidth = "100%";
        el.style.maxHeight = "100%";
        el.style.width = "auto";
        el.style.height = "auto";
        el.style.objectFit = "contain";
        el.style.margin = "0 auto";
      });
    } else {
      const track = document.createElement("div");
      track.className = "epub-columns-track";
      track.style.width = `${this.innerW}px`;
      track.style.height = `${this.innerH}px`;
      track.style.columnWidth = `${this.innerW}px`;
      track.style.fontSize = `${opts.fontSize}px`;
      track.style.lineHeight = String(opts.lineHeight);
      track.style.fontFamily = opts.fontFamily;
      track.style.direction = opts.direction;

      const shift = pageInfo.localPage * this.innerW;
      track.style.transform = opts.direction === "rtl" ? `translateX(${shift}px)` : `translateX(-${shift}px)`;
      track.innerHTML = chapter.html;

      highlightTextInElement(track, opts.annotations, pageIndex);
      viewport.appendChild(track);
    }

    const footer = document.createElement("div");
    footer.className = "page-number-footer";
    footer.textContent = `${pageIndex + 1} / ${this.totalPages}`;

    box.appendChild(viewport);
    box.appendChild(footer);

    containerEl.innerHTML = "";
    containerEl.appendChild(box);
  }

  async getPageText(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return "";
    const pageInfo = this.pages[pageIndex];
    const text = (this.chapters[pageInfo.chapterIndex]?.text || "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const total = Math.max(1, pageInfo.totalInChapter);
    const chunkLen = Math.ceil(text.length / total);
    const start = pageInfo.localPage * chunkLen;
    return text.slice(start, start + chunkLen).trim();
  }

  async search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (let c = 0; c < this.chapters.length; c++) {
      const text = this.chapters[c].text || "";
      const lower = text.toLowerCase();
      let idx = lower.indexOf(q);
      const chapterPages = this.pages
        .map((p, pageIdx) => ({ ...p, pageIdx }))
        .filter((p) => p.chapterIndex === c);
      if (!chapterPages.length) continue;

      while (idx !== -1) {
        const ratio = text.length > 0 ? idx / text.length : 0;
        const estLocal = Math.min(chapterPages.length - 1, Math.floor(ratio * chapterPages.length));
        results.push({
          pageIndex: chapterPages[estLocal].pageIdx,
          snippet: makeSnippet(text, idx, q.length),
        });
        idx = lower.indexOf(q, idx + q.length);
        if (results.length >= 80) return results;
      }
    }
    return results;
  }

  cleanup() {
    for (const url of this.blobUrls) {
      URL.revokeObjectURL(url);
    }
    this.blobUrls = [];
  }
}

/* =========================================================
   COMIC / MANGA BOOK ENGINE (CBR / CBZ)
   ========================================================= */
const COMIC_IMG_RE = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
const comicNaturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function isValidComicEntry(path) {
  if (!path) return false;
  const norm = path.replace(/\\/g, "/");
  const parts = norm.split("/").filter(Boolean);
  if (!parts.length) return false;
  for (const p of parts) {
    if (p === "__MACOSX" || p.startsWith(".")) return false;
  }
  const base = parts[parts.length - 1].toLowerCase();
  if (base === "thumbs.db" || base === "desktop.ini") return false;
  return COMIC_IMG_RE.test(base);
}

function guessImageMime(name) {
  const lower = (name || "").toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".bmp")) return "image/bmp";
  if (lower.endsWith(".avif")) return "image/avif";
  return "image/jpeg";
}

function detectComicDirection(fileName) {
  const s = fileName || "";
  if (/[\u0600-\u06FF\u3040-\u30FF\u4E00-\u9FFF]/.test(s)) return "rtl";
  if (/\b(manga|manhua|doujin|tankoubon|raws?|jp)\b/i.test(s)) return "rtl";
  return "ltr";
}

function parseComicInfoXml(xmlStr) {
  if (!xmlStr) return {};
  try {
    const doc = new DOMParser().parseFromString(xmlStr, "application/xml");
    const getTxt = (tag) => {
      const el = doc.getElementsByTagName(tag)[0];
      return el?.textContent?.trim() || "";
    };
    const title = getTxt("Title");
    const series = getTxt("Series");
    const number = getTxt("Number");
    const volume = getTxt("Volume");
    const writer = getTxt("Writer") || getTxt("Penciller") || getTxt("Author");
    const publisher = getTxt("Publisher");
    const year = getTxt("Year");
    const synopsis = getTxt("Summary");
    const genreRaw = getTxt("Genre");
    const genres = genreRaw ? genreRaw.split(/[,;/]+/).map((s) => s.trim()).filter(Boolean) : [];
    const mangaFlag = getTxt("Manga").toLowerCase();
    let direction = "";
    if (mangaFlag.includes("righttoleft") || mangaFlag === "yes") direction = "rtl";
    else if (mangaFlag === "no") direction = "ltr";

    let displayTitle = title;
    if (series && !title) {
      const suffix = number ? ` #${number}` : volume ? ` Vol.${volume}` : "";
      displayTitle = `${series}${suffix}`;
    } else if (series && title && !title.toLowerCase().includes(series.toLowerCase())) {
      displayTitle = `${series} - ${title}`;
    }

    return { title: displayTitle, series, author: writer, publisher, year, synopsis, genres, direction };
  } catch {
    return {};
  }
}

class ComicBook {
  constructor(opts) {
    this.type = opts.type; // "cbr" or "cbz"
    this.isComic = true;
    const meta = opts.meta || {};
    this.title = meta.title || opts.title;
    this.author = meta.author || "";
    this.publisher = meta.publisher || "";
    this.year = meta.year || "";
    this.synopsis = meta.synopsis || "";
    this.comicGenres = Array.isArray(meta.genres) ? meta.genres : [];
    this.totalPages = opts.pageCount;
    this.toc = [];
    this.defaultDirection = meta.direction || detectComicDirection(opts.fileName);
    this._mode = opts.mode; // "zip" or "server"
    this._zip = opts.zip || null;
    this._zipEntries = opts.zipEntries || [];
    this._sessionId = opts.sessionId || null;
    this._pageNames = opts.pageNames || [];
    this._urlCache = new Map();
    this._cropUrlCache = new Map();
    this._imgCache = new Map();
    this._metaCache = new Map();
    this._blobUrls = [];
  }

  static async load(arrayBuffer, fileName) {
    const ext = fileName.toLowerCase().endsWith(".cbz") ? "cbz" : "cbr";
    const title = fileName.replace(/\.(cbr|cbz)$/i, "");
    const bytes = new Uint8Array(arrayBuffer);
    const isZipMagic = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && (bytes[2] === 0x03 || bytes[2] === 0x05);

    // Fast in-browser path for ZIP-based CBZ or ZIP-disguised-as-CBR
    if (isZipMagic && window.JSZip) {
      try {
        const zip = await JSZip.loadAsync(arrayBuffer);
        const allFiles = Object.values(zip.files);
        const entries = allFiles
          .filter((f) => !f.dir && isValidComicEntry(f.name))
          .sort((a, b) => comicNaturalCollator.compare(a.name, b.name));
        let meta = {};
        const xmlEntry = allFiles.find((f) => !f.dir && f.name.split("/").pop().toLowerCase() === "comicinfo.xml");
        if (xmlEntry) {
          meta = parseComicInfoXml(await xmlEntry.async("text"));
        }
        if (entries.length > 0) {
          return new ComicBook({
            type: ext,
            title,
            fileName,
            mode: "zip",
            zip,
            zipEntries: entries,
            pageNames: entries.map((e) => e.name.split("/").pop()),
            pageCount: entries.length,
            meta,
          });
        }
      } catch {
        // Fall through to backend extractor
      }
    }

    // Backend / Native Archive Extractor for RAR4/RAR5/7z/CBR
    const data = window.ShimiPlatform
      ? await window.ShimiPlatform.openComicArchive(arrayBuffer, fileName)
      : await (async () => {
          const resp = await fetch(`/api/comic/open?name=${encodeURIComponent(fileName)}`, {
            method: "POST",
            body: arrayBuffer,
          });
          const j = await resp.json().catch(() => ({ ok: false, error: "تعذر قراءة رد الخادم." }));
          if (!resp.ok || !j.ok || !j.pageCount) throw new Error(j.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
          return j;
        })();
    if (!data || !data.ok || !data.pageCount) {
      throw new Error(data?.error || "تعذر فتح ملف الكوميكس (CBR/CBZ).");
    }

    return new ComicBook({
      type: ext,
      title,
      fileName,
      mode: "server",
      sessionId: data.sessionId,
      pageNames: data.pages || [],
      pageCount: data.pageCount,
      meta: data.meta || {},
    });
  }

  async exportPageBlob(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._mode === "zip") {
      const entry = this._zipEntries[pageIndex];
      const ab = await entry.async("arraybuffer");
      const mime = guessImageMime(entry.name);
      const ext = (entry.name.match(/\.(jpe?g|png|webp|gif|bmp|avif)$/i)?.[1] || "jpg").toLowerCase();
      return { blob: new Blob([ab], { type: mime }), ext };
    }
    const url = await this._getPageUrl(pageIndex);
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const blob = await resp.blob();
    const pname = this._pageNames[pageIndex] || "page.jpg";
    const ext = (pname.match(/\.(jpe?g|png|webp|gif|bmp|avif)$/i)?.[1] || "jpg").toLowerCase();
    return { blob, ext };
  }

  async _getPageUrl(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._urlCache.has(pageIndex)) return this._urlCache.get(pageIndex);

    if (this._mode === "zip") {
      const entry = this._zipEntries[pageIndex];
      const ab = await entry.async("arraybuffer");
      const blob = new Blob([ab], { type: guessImageMime(entry.name) });
      const url = URL.createObjectURL(blob);
      this._blobUrls.push(url);
      this._urlCache.set(pageIndex, url);
      return url;
    } else {
      const url = window.ShimiPlatform
        ? window.ShimiPlatform.getComicPageUrl(this._sessionId, pageIndex)
        : `/api/comic/page?session=${encodeURIComponent(this._sessionId)}&index=${pageIndex}`;
      this._urlCache.set(pageIndex, url);
      return url;
    }
  }

  async _loadImage(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._imgCache.has(pageIndex)) return this._imgCache.get(pageIndex);

    const url = await this._getPageUrl(pageIndex);
    if (!url) return null;

    const img = new Image();
    img.decoding = "async";
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });

    const meta = {
      width: img.naturalWidth || 1,
      height: img.naturalHeight || 1,
      isWide: (img.naturalWidth || 1) > (img.naturalHeight || 1) * 1.15,
    };
    this._metaCache.set(pageIndex, meta);

    // Keep decoded Image cache bounded to avoid high RAM usage on huge volumes
    const maxCache = window.ShimiPlatform?.isAndroid?.() ? 14 : 24;
    if (this._imgCache.size >= maxCache) {
      const oldestKey = this._imgCache.keys().next().value;
      this._imgCache.delete(oldestKey);
    }
    this._imgCache.set(pageIndex, img);
    return img;
  }

  async ensurePageMeta(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return null;
    if (this._metaCache.has(pageIndex)) return this._metaCache.get(pageIndex);
    try {
      await this._loadImage(pageIndex);
      return this._metaCache.get(pageIndex) || null;
    } catch {
      return null;
    }
  }

  isWidePage(pageIndex) {
    return Boolean(this._metaCache.get(pageIndex)?.isWide);
  }

  async getCoverDataUrl() {
    try {
      const img = await this._loadImage(0);
      if (!img) return null;
      const targetW = 220;
      const scale = targetW / Math.max(1, img.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.8);
    } catch {
      return null;
    }
  }

  async renderThumbnail(pageIndex, canvas) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    try {
      const img = await this._loadImage(pageIndex);
      if (!img) return;
      const targetW = 110;
      const scale = targetW / Math.max(1, img.naturalWidth);
      canvas.width = targetW;
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      ctx.fillStyle = "#111111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    } catch {
      // Ignore thumbnail error
    }
  }

  async preRender(pageIndex) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) return;
    try {
      await this._loadImage(pageIndex);
    } catch {
      // Ignore preload errors
    }
  }

  async _getCroppedUrl(pageIndex) {
    if (this._cropUrlCache.has(pageIndex)) return this._cropUrlCache.get(pageIndex);
    const img = await this._loadImage(pageIndex);
    if (!img) return null;

    const nw = img.naturalWidth || 0;
    const nh = img.naturalHeight || 0;
    if (nw < 80 || nh < 80) return null;

    // Fast downsampled scan to find white or black uniform margins
    const maxScan = 640;
    const scale = Math.min(1, maxScan / Math.max(nw, nh));
    const sw = Math.max(1, Math.round(nw * scale));
    const sh = Math.max(1, Math.round(nh * scale));

    const scanCanvas = document.createElement("canvas");
    scanCanvas.width = sw;
    scanCanvas.height = sh;
    const sctx = scanCanvas.getContext("2d", { willReadFrequently: true });
    sctx.drawImage(img, 0, 0, sw, sh);
    const data = sctx.getImageData(0, 0, sw, sh).data;

    // Detect whether border is predominantly white or dark
    const cIdx = (x, y) => (y * sw + x) * 4;
    const corners = [cIdx(2, 2), cIdx(sw - 3, 2), cIdx(2, sh - 3), cIdx(sw - 3, sh - 3)];
    let avgLum = 0;
    for (const ci of corners) avgLum += (data[ci] + data[ci + 1] + data[ci + 2]) / 3;
    avgLum /= corners.length;
    const isLightBorder = avgLum >= 230;
    const isDarkBorder = avgLum <= 24;
    if (!isLightBorder && !isDarkBorder) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    let minX = sw, minY = sh, maxX = 0, maxY = 0;
    const step = 2;
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        const idx = (y * sw + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const isContent = isLightBorder
          ? (r < 238 || g < 238 || b < 238)
          : (r > 22 || g > 22 || b > 22);
        if (isContent) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX + 16 || maxY <= minY + 16) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    const padX = Math.max(2, Math.round((maxX - minX) * 0.015));
    const padY = Math.max(2, Math.round((maxY - minY) * 0.015));
    minX = Math.max(0, minX - padX);
    minY = Math.max(0, minY - padY);
    maxX = Math.min(sw, maxX + padX);
    maxY = Math.min(sh, maxY + padY);

    const cropRatioW = (maxX - minX) / sw;
    const cropRatioH = (maxY - minY) / sh;
    if (cropRatioW > 0.96 && cropRatioH > 0.96) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }

    const sx = Math.round(minX / scale);
    const sy = Math.round(minY / scale);
    const cw = Math.min(nw - sx, Math.max(1, Math.round((maxX - minX) / scale)));
    const ch = Math.min(nh - sy, Math.max(1, Math.round((maxY - minY) / scale)));

    const outCanvas = document.createElement("canvas");
    outCanvas.width = cw;
    outCanvas.height = ch;
    outCanvas.getContext("2d", { alpha: false }).drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);

    const blob = await new Promise((resolve) => outCanvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) {
      this._cropUrlCache.set(pageIndex, null);
      return null;
    }
    const url = URL.createObjectURL(blob);
    this._blobUrls.push(url);
    this._cropUrlCache.set(pageIndex, url);
    return url;
  }

  async renderPage(pageIndex, containerEl, opts = {}) {
    if (pageIndex < 0 || pageIndex >= this.totalPages) {
      containerEl.innerHTML = '<div class="empty-page-slot"></div>';
      return;
    }

    let url = await this._getPageUrl(pageIndex);
    if (!url) {
      containerEl.innerHTML = '<div class="empty-page-slot"></div>';
      return;
    }

    // Ensure metadata is populated for Smart Spread Detection
    await this._loadImage(pageIndex).catch(() => null);

    if (opts.autoCrop) {
      const croppedUrl = await this._getCroppedUrl(pageIndex).catch(() => null);
      if (croppedUrl) url = croppedUrl;
    }

    const box = document.createElement("div");
    box.className = opts.webtoon ? "comic-page-box comic-webtoon-box" : "comic-page-box";

    const img = document.createElement("img");
    img.className = "comic-page-img";
    img.src = url;
    img.alt = `Page ${pageIndex + 1}`;
    img.draggable = false;

    const footer = document.createElement("div");
    footer.className = "page-number-footer comic-page-footer";
    footer.textContent = `${pageIndex + 1} / ${this.totalPages}`;

    box.appendChild(img);
    box.appendChild(footer);

    containerEl.innerHTML = "";
    containerEl.appendChild(box);
  }

  async getPageText() {
    return "";
  }

  async search() {
    return [];
  }

  cleanup() {
    for (const url of this._blobUrls) {
      URL.revokeObjectURL(url);
    }
    this._blobUrls = [];
    this._urlCache.clear();
    this._cropUrlCache.clear();
    this._imgCache.clear();
    this._metaCache.clear();
    if (this._sessionId) {
      const sid = this._sessionId;
      this._sessionId = null;
      if (window.ShimiPlatform) window.ShimiPlatform.closeComicSession(sid);
      else fetch(`/api/comic/close?session=${encodeURIComponent(sid)}`, { method: "POST" }).catch(() => {});
    }
  }
}

window.BookEngine = {
  async loadBuffer(buffer, fileName) {
    const name = fileName.toLowerCase();
    if (name.endsWith(".pdf")) return await PdfBook.load(buffer, fileName);
    if (name.endsWith(".epub")) return await EpubBook.load(buffer, fileName);
    if (name.endsWith(".cbr") || name.endsWith(".cbz")) return await ComicBook.load(buffer, fileName);
    throw new Error("صيغة الملف غير مدعومة. يرجى اختيار ملف EPUB أو PDF أو CBR أو CBZ.");
  },
};
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
