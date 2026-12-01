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

/* ==================================================