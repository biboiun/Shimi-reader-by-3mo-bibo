<<<<<<< HEAD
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

  async pdfToEpub(buffer, fileName, onProgress, mode = "auto") {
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
    const dir = arCount > laCount * 0.5 || /[\u0600-\u06FF]/.test(title) ? "rtl" : "ltr";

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
      `body { font-family: "Segoe UI", Tahoma, Arial, sans-serif; line-height: 1.75; direction: ${dir}; margin: 5%; }
p { margin: 0 0 0.8em; text-align: justify; }
.img-page { text-align: center; margin: 0; }
img { max-width: 100%; height: auto; display: block; margin: 0 auto; }`
    );

    const manifestItems = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
    const spineItems = [];
    const navPoints = [];

    for (let i = 1; i <= total; i++) {
      const page = await pdfDoc.getPage(i);
      const tc = await page.getTextContent();
      const lines = this.extractParagraphsFromPdfItems(tc.items);
      const plainLen = lines.join(" ").trim().length;

      let bodyHtml = "";
      if (mode === "image" || plainLen < 35) {
        const vp = page.getViewport({ scale: 1.45 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        const ctx = canvas.getContext("2d", { alpha: false });
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;

        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const b64 = dataUrl.split(",")[1];
        const imgHref = `images/page_${i}.jpg`;
        zip.file(`OEBPS/${imgHref}`, b64, { base64: true });
        manifestItems.push(`<item id="img_${i}" href="${imgHref}" media-type="image/jpeg"/>`);
        bodyHtml = `<div class="img-page"><img src="${imgHref}" alt="Page ${i}"/></div>`;
      } else {
        bodyHtml = lines.map((ln) => `<p>${this.escapeXml(ln)}</p>`).join("\n");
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
<body>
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

    pdfDoc.destroy();

    zip.file(
      "OEBPS/content.opf",
      `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${this.escapeXml(title)}</dc:title>
    <dc:creator>${this.escapeXml(author)}</dc:creator>
    <dc:language>${dir === "rtl" ? "ar" : "en"}</dc:language>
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
=======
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

  async pdfToEpub(buffer, fileName, onProgress, mode = "auto") {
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
    const dir = arCount > laCount * 0.5 || /[\u0600-\u06FF]/.test(title) ? "rtl" : "ltr";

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
      `body { font-family: "Segoe UI", Tahoma, Arial, sans-serif; line-height: 1.75; direction: ${dir}; margin: 5%; }
p { margin: 0 0 0.8em; text-align: justify; }
.img-page { text-align: center; margin: 0; }
img { max-width: 100%; height: auto; display: block; margin: 0 auto; }`
    );

    const manifestItems = [`<item id="css" href="style.css" media-type="text/css"/>`, `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`];
    const spineItems = [];
    const navPoints = [];

    for (let i = 1; i <= total; i++) {
      const page = await pdfDoc.getPage(i);
      const tc = await page.getTextContent();
      const lines = this.extractParagraphsFromPdfItems(tc.items);
      const plainLen = lines.join(" ").trim().length;

      let bodyHtml = "";
      if (mode === "image" || plainLen < 35) {
        const vp = page.getViewport({ scale: 1.45 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        const ctx = canvas.getContext("2d", { alpha: false });
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;

        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const b64 = dataUrl.split(",")[1];
        const imgHref = `images/page_${i}.jpg`;
        zip.file(`OEBPS/${imgHref}`, b64, { base64: true });
        manifestItems.push(`<item id="img_${i}" href="${imgHref}" media-type="image/jpeg"/>`);
        bodyHtml = `<div class="img-page"><img src="${imgHref}" alt="Page ${i}"/></div>`;
      } else {
        bodyHtml = lines.map((ln) => `<p>${this.escapeXml(ln)}</p>`).join("\n");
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
<body>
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

    pdfDoc.destroy();

    zip.file(
      "OEBPS/content.opf",
      `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${this.escapeXml(title)}</dc:title>
    <dc:creator>${this.escapeXml(author)}</dc:creator>
    <dc:language>${dir === "rtl" ? "ar" : "en"}</dc:language>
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
>>>>>>> 3f53ef131092917f7178e62fd81f2ba211a79ae7
