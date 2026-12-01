/* Offline PDF <-> EPUB Book Converter */

window.BookConverter = {
  escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  },

  extractParagraphsFromPdfItems(items) {
    if (!items || !items.length) return [];
    const lines = [];
    let curLine = "";
    let lastY = null;
    for (const it of items) {
      const y = it.transform ? Math.round(it.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 6) {
        if (curLine.trim()) lines.push(curLine.trim());
        curLine = it.str || "";
      } else {
        curLine += (curLine && !curLine.endsWith(" ") && !(it.str || "").startsWith(" ") ? " " : "") + (it.str || "");
      }
      if (y !== null) lastY = y;
    }
    if (curLine.trim()) lines.push(curLine.trim());
    return lines;
  },

  async ensureTesseract() {
    if (window.Tesseract?.createWorker) return window.Tesseract;
    await new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-shimi-tesseract="1"]');
      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.dataset.shimiTesseract = "1";
      s.onload = resolve;
      s.onerror = () => reject(new Error("تعذر تحميل محرك الـ OCR (تأكد من الاتصال بالإنترنت في أول استخدام)."));
      document.head.appendChild(s);
    });
    if (!window.Tesseract?.createWorker) {
      throw new Error("محرك الـ OCR غير متاح حالياً.");
    }
    return window.Tesseract;
  },

  preprocessCanvasForOcr(srcCanvas) {
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    const ctx = out.getContext("2d", { alpha: false });
    ctx.drawImage(srcCanvas, 0, 0);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // 1. Grayscale + find dynamic range (ignore extreme 1% outliers)
    const hist = new Uint32Array(256);
    const totalPixels = w * h;
    const gray = new Uint8Array(totalPixels);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const g = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
      gray[p] = g;
      hist[g]++;
    }
    let lo = 0;
    let hi = 255;
    let acc = 0;
    const lowCut = totalPixels * 0.01;
    const highCut = totalPixels * 0.98;
    for (let v = 0; v < 256; v++) {
      acc += hist[v];
      if (acc >= lowCut) { lo = v; break; }
    }
    acc = 0;
    for (let v = 0; v < 256; v++) {
      acc += hist[v];
      if (acc >= highCut) { hi = v; break; }
    }
    const range = Math.max(20, hi - lo);

    // 2. Auto-contrast stretch + clean white background push (removes yellowing/paper texture)
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      let v = ((gray[p] - lo) * 255) / range;
      if (v < 0) v = 0;
      else if (v > 255) v = 255;
      // Gently push light background to pure white and darken ink for crisp OCR
      if (v > 215) v = 255;
      else if (v < 110) v = Math.max(0, v * 0.8);
      d[i] = d[i + 1] = d[i + 2] = v;
    }
    ctx.putImageData(imgData, 0, 0);
    return out;
  },

  isGarbageOcrLine(lineText, ocrLang) {
    const t = String(lineText || "").trim();
    if (!t) return true;
    const compact = t.replace(/\s+/g, "");
    if (!compact) return true;
    // Pure decorative dividers / ornaments misread as long digit+punctuation strings
    const digitsAndPunct = (compact.match(/[0-9٠-٩.,:;[\](){}_\-=+|\\\/<>~`*^%$#@!]/g) || []).length;
    if (compact.length >= 6 && digitsAndPunct / compact.length > 0.78 && !/^\d{1,4}$/.test(compact)) {
      return true;
    }
    // Single isolated character that isn't a page number
    if (compact.length === 1 && !/[0-9٠-٩]/.test(compact)) return true;
    // Many scattered 1-letter tokens (classic cover art / ornament hallucination)
    const isJapanese = String(ocrLang || "").includes("jpn");
    if (!isJapanese) {
      const words = t.split(/\s+/).filter(Boolean);
      if (words.length >= 5) {
        const singleCharWords = words.filter((w) => w.replace(/[.,،؛:!؟"'()[\]]/g, "").length <= 1).length;
        if (singleCharWords / words.length >= 0.5) return true;
      }
    }
    return false;
  },

  extractCleanOcrParagraphs(ocrData, ocrLang) {
    const isJapanese = String(ocrLang || "").includes("jpn");
    const linesArr = Array.isArray(ocrData?.lines) ? ocrData.lines : null;
    if (linesArr && linesArr.length) {
      const kept = [];
      for (const ln of linesArr) {
        const conf = typeof ln.confidence === "number" ? ln.confidence : 70;
        const txt = String(ln.text || "").replace(/\r?\n/g, " ").trim();
        if (!txt) continue;
        if (conf < 44) continue;
        if (this.isGarbageOcrLine(txt, ocrLang)) continue;
        const y0 = ln.bbox?.y0 ?? null;
        const y1 = ln.bbox?.y1 ?? null;
        kept.push({ txt, y0, y1, h: y0 !== null && y1 !== null ? Math.max(10, y1 - y0) : 24 });
      }
      if (!kept.length) return [];
      const paragraphs = [];
      let cur = [kept[0].txt];
      for (let k = 1; k < kept.length; k++) {
        const prev = kept[k - 1];
        const curr = kept[k];
        const gap = prev.y1 !== null && curr.y0 !== null ? curr.y0 - prev.y1 : 0;
        const avgH = (prev.h + curr.h) / 2;
        if (gap > avgH * 0.85) {
          paragraphs.push((isJapanese ? cur.join("") : cur.join(" ")).replace(/\s{2,}/g, " ").trim());
          cur = [curr.txt];
        } else {
          cur.push(curr.txt);
        }
      }
      if (cur.length) {
        paragraphs.push((isJapanese ? cur.join("") : cur.join(" ")).replace(/\s{2,}/g, " ").trim());
      }
      return paragraphs.filter(Boolean);
    }
    return this.ocrTextToParagraphs(ocrData?.text || "", ocrLang).filter((p) => !this.isGarbageOcrLine(p, ocrLang));
  },

  isLikelyCoverOrIllustration(ocrData, paragraphs, pageNum) {
    const conf = typeof ocrData?.confidence === "number" ? ocrData.confidence : 60;
    const joined = paragraphs.join(" ").trim();
    const charCount = joined.replace(/\s+/g, "").length;
    if (charCount < 15) return true;
    // Page 1 is almost always a cover image unless it has dense, high-confidence body prose
    if (pageNum === 1 && (conf < 78 || charCount < 180)) return true;
    // General illustration/artwork page with low confidence
    if (conf < 54 && charCount < 220) return true;
    return false;
  },

  async geminiOcrPage(base64Jpeg, apiKey, ocrLang, pageNum) {
    const langHint =
      ocrLang === "ara" ? "Arabic" :
      ocrLang === "eng" ? "English" :
      ocrLang === "jpn" ? "Japanese (horizontal)" :
      ocrLang === "jpn_vert" ? "Japanese (vertical right-to-left columns, read top-to-bottom, right-to-left, ignore furigana ruby text)" :
      ocrLang === "jpn+eng" ? "Japanese and English" :
      ocrLang === "ara+eng" ? "Arabic and English" :
      "Arabic, English, or Japanese";

    const prompt =
      `You are a high-precision book OCR engine. Language hint: ${langHint}.\n` +
      `Rules:\n` +
      `1. If this page is a book cover, title artwork, full-page illustration, or blank page with no readable body text, reply with ONLY: [[IMAGE_PAGE]]\n` +
      `2. Otherwise, transcribe ALL readable body text accurately in its exact original language.\n` +
      `3. Separate paragraphs with a single blank line.\n` +
      `4. Ignore decorative ornaments, borders, watermarks, headers/footers, and standalone page numbers.\n` +
      `5. Output ONLY the extracted text (no markdown fences, no commentary, no translation).`;

    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";
    const body = {
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { mimeType: "image/jpeg", data: base64Jpeg } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
      },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
        { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" },
      ],
    };

    let lastErr = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey.trim(),
        },
        body: JSON.stringify(body),
      });

      if (resp.status === 429 || resp.status === 503) {
        const waitMs = 2500 * (attempt + 1);
        await new Promise((r) => setTimeout(r, waitMs));
        lastErr = new Error(`تجاوز حد الطلبات المؤقت في صفحة ${pageNum} (429)`);
        continue;
      }

      if (!resp.ok) {
        let msg = `HTTP ${resp.status}`;
        try {
          const errJson = await resp.json();
          if (errJson?.error?.message) msg = errJson.error.message;
        } catch {}
        if (resp.status === 400 || resp.status === 401 || resp.status === 403) {
          throw new Error(`مفتاح Gemini API غير صحيح أو غير مفعّل: ${msg}`);
        }
        throw new Error(`خطأ من Gemini API في صفحة ${pageNum}: ${msg}`);
      }

      const data = await resp.json();
      const text = (data?.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || "")
        .join("\n")
        .trim();
      return text;
    }
    throw lastErr || new Error(`تعذر استخراج النص بالذكاء الاصطناعي في صفحة ${pageNum}`);
  },

  ocrTextToParagraphs(rawText, ocrLang) {
    if (!rawText) return [];
    const normalized = rawText.replace(/\r\n/g, "\n").trim();
    if (!normalized) return [];
    const isJapanese = String(ocrLang || "").includes("jpn");
    const blocks = normalized.split(/\n{2,}/);
    const out = [];
    for (const blk of blocks) {
      const cleanedLines = blk
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      if (!cleanedLines.length) continue;
      // Japanese doesn't use spaces between wrapped lines
      const joined = isJapanese ? cleanedLines.join("") : cleanedLines.join(" ");
      out.push(joined.replace(/\s{2,}/g, " ").trim());
    }
    return out;
  },

  async pdfToEpub(buffer, fileName, onProgress, mode = "auto", ocrLang = "ara", geminiApiKey = "") {
    const pdfDoc = await pdfjsLib.getDocument({ data: buffer.slice(0) }).promise;
    const total = pdfDoc.numPages;
    const baseName = fileName.replace(/\.pdf$/i, "");

    let title = baseName;
    let author = "Unknown";
    try {
      const meta = await pdfDoc.getMetadata();
      if (meta?.info?.Title?.trim()) title = meta.info.Title.trim();
      if (meta?.info?.Author?.trim()) author = meta.info.Author.trim();
    } catch {
      // Ignore metadata errors
    }

    // Detect RTL
    let sample = "";
    for (let i = 1; i <= Math.min(5, total); i++) {
      const p = await pdfDoc.getPage(i);
      const tc = await p.getTextContent();
      sample += " " + tc.items.map((x) => x.str).join(" ");
    }
    const arCount = (sample.match(/[\u0600-\u06FF]/g) || []).length;
    const laCount = (sample.match(/[A-Za-z]/g) || []).length;
    const langStr = String(ocrLang || "ara");
    const isOcrMode = mode === "ocr" || mode === "gemini_ocr";
    const ocrPrefersRtl = isOcrMode && langStr.startsWith("ara");
    const dir = arCount > laCount * 0.5 || /[\u0600-\u06FF]/.test(title) || (sample.trim().length < 30 && ocrPrefersRtl) ? "rtl" : "ltr";
    const docLang = langStr.includes("jpn") && !langStr.includes("ara") ? "ja" : (dir === "rtl" ? "ar" : "en");

    if (mode === "gemini_ocr" && !String(geminiApiKey || "").trim()) {
      throw new Error("يرجى إدخال مفتاح Gemini API أولاً (يمكنك الحصول عليه مجاناً من Google AI Studio).");
    }

    let ocrWorker = null;
    if (mode === "ocr") {
      if (onProgress) onProgress(0, total, "جاري تحميل محرك الـ OCR عالي الدقة ونموذج اللغة...");
      const Tesseract = await this.ensureTesseract();
      const workerOpts = {
        langPath: "https://cdn.jsdelivr.net/gh/naptha/tessdata@gh-pages/4.0.0_best",
        logger: (m) => {
          if (onProgress && m?.status && typeof m.progress === "number" && m.status.includes("loading")) {
            onProgress(0, total, `جاري تجهيز نموذج اللغة عالي الدقة (${Math.round(m.progress * 100)}%)...`);
          }
        },
      };
      try {
        ocrWorker = await Tesseract.createWorker(langStr, 1, workerOpts);
      } catch {
        // Fallback to default CDN if tessdata_best fails
        ocrWorker = await Tesseract.createWorker(langStr, 1, { logger: workerOpts.logger });
      }
    }

    const zip = new JSZip();
    zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
    zip.file(
      "META-INF/container.xml",
      `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`
    );

    zip.file(
      "OEBPS/style.css",
      `html, body { font-family: "Segoe UI", "Hiragino Sans", "Yu Gothic", Tahoma, Arial, sans-serif; line-height: 1.8; direction: ${dir}; margin: 5%; }
p { margin: 0 0 0.85em; text-align: justify; direction: ${dir}; unicode-bidi: plaintext; }
.img-page { text-align: center; margin: 0; }
img { max-width: 100%; height: auto; display: block; margin: 0 auto; }`
    );

    const manifestItems = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
    const spineItems = [];
    const navPoints = [];

    const embedCanvasAsImage = (canvas, pageNum) => {
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      const b64 = dataUrl.split(",")[1];
      const imgHref = `images/page_${pageNum}.jpg`;
      zip.file(`OEBPS/${imgHref}`, b64, { base64: true });
      manifestItems.push(`<item id="img_${pageNum}" href="${imgHref}" media-type="image/jpeg"/>`);
      return `<div class="img-page"><img src="${imgHref}" alt="Page ${pageNum}"/></div>`;
    };

    try {
      for (let i = 1; i <= total; i++) {
        const page = await pdfDoc.getPage(i);
        const tc = await page.getTextContent();
        const lines = this.extractParagraphsFromPdfItems(tc.items);
        const plainLen = lines.join(" ").trim().length;

        let bodyHtml = "";
        if (mode === "gemini_ocr" && plainLen < 35) {
          if (onProgress) onProgress(i - 1, total, `✨ جاري استخراج النص بـ Gemini AI... صفحة ${i} من ${total}`);
          const baseVp = page.getViewport({ scale: 1.0 });
          const scale = Math.min(2.0, 1600 / Math.max(1, baseVp.width));
          const vp = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          const ctx = canvas.getContext("2d", { alpha: false });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: vp }).promise;

          const jpegB64 = canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
          const aiText = await this.geminiOcrPage(jpegB64, geminiApiKey, langStr, i);

          if (!aiText || aiText.includes("[[IMAGE_PAGE]]")) {
            bodyHtml = embedCanvasAsImage(canvas, i);
          } else {
            const paragraphs = this.ocrTextToParagraphs(aiText, langStr);
            bodyHtml = paragraphs.length
              ? paragraphs.map((p) => `<p dir="${dir}">${this.escapeXml(p)}</p>`).join("\n")
              : embedCanvasAsImage(canvas, i);
          }
        } else if (mode === "ocr" && plainLen < 35 && ocrWorker) {
          if (onProgress) onProgress(i - 1, total, `جاري استخراج النص عالي الدقة (OCR)... صفحة ${i} من ${total}`);
          const baseVp = page.getViewport({ scale: 1.0 });
          const scale = Math.min(2.8, 2100 / Math.max(1, baseVp.width));
          const vp = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          const ctx = canvas.getContext("2d", { alpha: false });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: vp }).promise;

          const preppedCanvas = this.preprocessCanvasForOcr(canvas);
          const { data: ocrData } = await ocrWorker.recognize(preppedCanvas);
          const paragraphs = this.extractCleanOcrParagraphs(ocrData, langStr);

          if (!this.isLikelyCoverOrIllustration(ocrData, paragraphs, i)) {
            bodyHtml = paragraphs.map((p) => `<p dir="${dir}">${this.escapeXml(p)}</p>`).join("\n");
          } else {
            bodyHtml = embedCanvasAsImage(canvas, i);
          }
        } else if (mode === "image" || plainLen < 35) {
          const vp = page.getViewport({ scale: 1.45 });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          const ctx = canvas.getContext("2d", { alpha: false });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          bodyHtml = embedCanvasAsImage(canvas, i);
        } else {
          bodyHtml = lines.map((ln) => `<p dir="${dir}">${this.escapeXml(ln)}</p>`).join("\n");
        }

        const pageHref = `page_${i}.xhtml`;
        zip.file(
          `OEBPS/${pageHref}`,
          `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" dir="${dir}">
<head>
  <title>${this.escapeXml(title)} - ${i}</title>
  <link rel="stylesheet" type="text/css" href="style.css"/>
</head>
<body dir="${dir}">
${bodyHtml}
</body>
</html>`
        );

        manifestItems.push(`<item id="p_${i}" href="${pageHref}" media-type="application/xhtml+xml"/>`);
        spineItems.push(`<itemref idref="p_${i}"/>`);
        if (i === 1 || i % 10 === 0) {
          navPoints.push(
            `<navPoint id="nav_${i}" playOrder="${navPoints.length + 1}"><navLabel><text>Page ${i}</text></navLabel><content src="${pageHref}"/></navPoint>`
          );
        }
        if (onProgress) onProgress(i, total);
      }
    } finally {
      if (ocrWorker) {
        try { await ocrWorker.terminate(); } catch {}
      }
      pdfDoc.destroy();
    }

    zip.file(
      "OEBPS/content.opf",
      `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${this.escapeXml(title)}</dc:title>
    <dc:creator>${this.escapeXml(author)}</dc:creator>
    <dc:language>${docLang}</dc:language>
    <dc:identifier id="BookId">shimi-${Date.now()}</dc:identifier>
  </metadata>
  <manifest>
    ${manifestItems.join("\n    ")}
  </manifest>
  <spine toc="ncx" page-progression-direction="${dir}">
    ${spineItems.join("\n    ")}
  </spine>
</package>`
    );

    zip.file(
      "OEBPS/toc.ncx",
      `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head><meta name="dtb:uid" content="shimi-${Date.now()}"/></head>
  <docTitle><text>${this.escapeXml(title)}</text></docTitle>
  <navMap>
    ${navPoints.join("\n    ")}
  </navMap>
</ncx>`
    );

    const blob = await zip.generateAsync({ type: "blob", mimeType: "application/epub+zip" });
    const outBuffer = await blob.arrayBuffer();
    return { blob, outName: `${baseName}.epub`, buffer: outBuffer };
  },

  async epubToPdf(buffer, fileName, onProgress) {
    if (!window.jspdf?.jsPDF || !window.html2canvas) {
      throw new Error("مكتبات تحويل PDF غير محملة.");
    }
    const baseName = fileName.replace(/\.epub$/i, "");
    const epub = await BookEngine.loadBuffer(buffer, fileName);

    const pageW = 720;
    const pageH = 1018;
    const opts = {
      width: pageW,
      height: pageH,
      theme: "light",
      fontSize: 18,
      lineHeight: 1.75,
      fontFamily: '"Segoe UI", Tahoma, Arial, sans-serif',
      margin: "normal",
      direction: epub.defaultDirection || "ltr",
      hideBlanks: true,
      annotations: [],
    };
    epub.paginate(pageW, pageH, opts);

    const stage = document.createElement("div");
    stage.className = "theme-light";
    stage.style.cssText = `
      position: fixed;
      left: -99999px;
      top: 0;
      width: ${pageW}px;
      height: ${pageH}px;
      background: #ffffff;
      color: #1c2026;
      overflow: hidden;
    `;
    document.body.appendChild(stage);

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
    const pdfW = doc.internal.pageSize.getWidth();
    const pdfH = doc.internal.pageSize.getHeight();

    try {
      for (let i = 0; i < epub.totalPages; i++) {
        await epub.renderPage(i, stage, opts);
        const canvas = await window.html2canvas(stage, {
          scale: 1.4,
          backgroundColor: "#ffffff",
          useCORS: true,
          logging: false,
        });
        const imgData = canvas.toDataURL("image/jpeg", 0.86);
        if (i > 0) doc.addPage();
        doc.addImage(imgData, "JPEG", 0, 0, pdfW, pdfH);
        if (onProgress) onProgress(i + 1, epub.totalPages);
      }
    } finally {
      stage.remove();
      epub.cleanup();
    }

    const blob = doc.output("blob");
    const outBuffer = await blob.arrayBuffer();
    return { blob, outName: `${baseName}.pdf`, buffer: outBuffer };
  },

  async comicToCbz(buffer, fileName, onProgress) {
    if (!window.JSZip) throw new Error("مكتبة JSZip غير محملة.");
    const baseName = fileName.replace(/\.(cbr|cbz)$/i, "");
    const comic = await BookEngine.loadBuffer(buffer, fileName);
    const zip = new JSZip();
    const padLen = Math.max(3, String(comic.totalPages).length);

    try {
      for (let i = 0; i < comic.totalPages; i++) {
        const exported = await comic.exportPageBlob(i);
        if (exported?.blob) {
          const ab = await exported.blob.arrayBuffer();
          const num = String(i + 1).padStart(padLen, "0");
          zip.file(`${num}.${exported.ext || "jpg"}`, ab);
        }
        if (onProgress) onProgress(i + 1, comic.totalPages);
      }
    } finally {
      comic.cleanup();
    }

    const blob = await zip.generateAsync({ type: "blob", mimeType: "application/vnd.comicbook+zip" });
    const outBuffer = await blob.arrayBuffer();
    return { blob, outName: `${baseName}.cbz`, buffer: outBuffer };
  },

  async comicToPdf(buffer, fileName, onProgress) {
    if (!window.jspdf?.jsPDF) throw new Error("مكتبة تحويل PDF غير محملة.");
    const baseName = fileName.replace(/\.(cbr|cbz)$/i, "");
    const comic = await BookEngine.loadBuffer(buffer, fileName);
    const { jsPDF } = window.jspdf;
    let doc = null;

    try {
      for (let i = 0; i < comic.totalPages; i++) {
        const exported = await comic.exportPageBlob(i);
        if (!exported?.blob) continue;
        const url = URL.createObjectURL(exported.blob);
        try {
          const img = new Image();
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = url;
          });
          const nw = img.naturalWidth || 800;
          const nh = img.naturalHeight || 1200;
          const orient = nw > nh ? "landscape" : "portrait";
          // Convert image via canvas to JPEG dataUrl for universal jsPDF compatibility (handles WebP/AVIF/PNG)
          const canvas = document.createElement("canvas");
          canvas.width = nw;
          canvas.height = nh;
          const ctx = canvas.getContext("2d", { alpha: false });
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, nw, nh);
          ctx.drawImage(img, 0, 0, nw, nh);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.88);

          // Use page aspect ratio directly in pt (capped at reasonable scale)
          const scale = Math.min(1, 1000 / Math.max(nw, nh));
          const pw = Math.round(nw * scale);
          const ph = Math.round(nh * scale);

          if (!doc) {
            doc = new jsPDF({ orientation: orient, unit: "pt", format: [pw, ph] });
          } else {
            doc.addPage([pw, ph], orient);
          }
          doc.addImage(dataUrl, "JPEG", 0, 0, pw, ph);
        } finally {
          URL.revokeObjectURL(url);
        }
        if (onProgress) onProgress(i + 1, comic.totalPages);
      }
    } finally {
      comic.cleanup();
    }

    if (!doc) throw new Error("لم يتم العثور على صفحات صالحة للتحويل.");
    const blob = doc.output("blob");
    const outBuffer = await blob.arrayBuffer();
    return { blob, outName: `${baseName}.pdf`, buffer: outBuffer };
  },
};
