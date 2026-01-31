// src/lib/export.ts
/**
 * 依赖：
 *   npm i html2canvas jspdf
 *
 * 用法：
 *   await exportPNG("report-root", "report.png", 2);
 *   await exportPDF("report-root", "report.pdf", { pageSize: "a4", margin: 10, scale: 2 });
 */
import { exportElementAsPNG, exportPDF } from "@/lib/export";
// 或老写法也可继续用（因为我们上面做了别名）：
// import { exportElementAsPNG, exportAsPDF } from "@/lib/export";

type PdfOptions = {
  pageSize?: "a4" | "letter";
  margin?: number;   // px
  scale?: number;    // html2canvas 渲染倍率
};

function toPxPerMM() {
  // A4: 210 x 297 mm, Letter: 216 x 279 mm
  // 96 dpi 的 CSS 像素里，1in = 96px，1in = 25.4mm => 1mm ≈ 96/25.4 px
  return 96 / 25.4;
}

function getPagePx(size: "a4" | "letter") {
  const pxPerMM = toPxPerMM();
  if (size === "letter") {
    return { width: Math.round(216 * pxPerMM), height: Math.round(279 * pxPerMM) };
  }
  // 默认 A4
  return { width: Math.round(210 * pxPerMM), height: Math.round(297 * pxPerMM) };
}

/** 导出为 PNG（整块容器截图） */
// src/lib/export.ts
export async function exportElementAsPNG(rootId: string, filename = "export") {
  const html2canvas = (await import("html2canvas")).default;
  const el = document.getElementById(rootId);
  if (!el) throw new Error(`Element #${rootId} not found`);
  const canvas = await html2canvas(el);
  const dataUrl = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `${filename}.png`;
  a.click();
}

export async function exportPDF(rootId: string, filename = "export") {
  const html2canvas = (await import("html2canvas")).default;
  const { jsPDF } = await import("jspdf");

  const el = document.getElementById(rootId);
  if (!el) throw new Error(`Element #${rootId} not found`);

  const canvas = await html2canvas(el);
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
  const imgW = canvas.width * ratio;
  const imgH = canvas.height * ratio;
  const x = (pageWidth - imgW) / 2;
  const y = (pageHeight - imgH) / 2;

  pdf.addImage(imgData, "PNG", x, y, imgW, imgH);
  pdf.save(`${filename}.pdf`);
}

// 兼容之前写法
export const exportAsPDF = exportPDF;
export async function exportPNG(rootId: string, filename = "report.png", scale = 2) {
  const el = typeof document !== "undefined" ? document.getElementById(rootId) : null;
  if (!el) throw new Error(`exportPNG: element #${rootId} not found`);

  const html2canvas = (await import("html2canvas")).default;

  const canvas = await html2canvas(el, {
    scale,
    backgroundColor: "#ffffff",
    useCORS: true,
    logging: false,
    allowTaint: true,
    windowWidth: document.documentElement.scrollWidth,
    windowHeight: document.documentElement.scrollHeight,
  });

  const dataUrl = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

/** 导出为 PDF（自动分页） */
export async function exportPDF(
  rootId: string,
  filename = "report.pdf",
  options: PdfOptions = {}
) {
  const el = typeof document !== "undefined" ? document.getElementById(rootId) : null;
  if (!el) throw new Error(`exportPDF: element #${rootId} not found`);

  const { pageSize = "a4", margin = 10, scale = 2 } = options;

  const html2canvas = (await import("html2canvas")).default;
  const { jsPDF } = await import("jspdf");

  // 将整个容器渲染成大画布
  const canvas = await html2canvas(el, {
    scale,
    backgroundColor: "#ffffff",
    useCORS: true,
    logging: false,
    allowTaint: true,
    windowWidth: document.documentElement.scrollWidth,
    windowHeight: document.documentElement.scrollHeight,
  });

  const imgData = canvas.toDataURL("image/jpeg", 0.95);

  // 计算页面尺寸（px）
  const page = getPagePx(pageSize);
  const pageW = page.width - margin * 2;
  const pageH = page.height - margin * 2;

  // 画布尺寸（px）
  const contentW = canvas.width;
  const contentH = canvas.height;

  // 保持等比缩放到页内
  const scaleToFit = Math.min(pageW / contentW, pageH / contentH);

  const pdf = new jsPDF({
    orientation: contentW >= contentH ? "landscape" : "portrait",
    unit: "px",
    format: [page.width, page.height],
    compress: true,
  });

  // 分片分页（按页高裁切）
  let y = 0;
  const step = Math.floor(pageH / scaleToFit);

  while (y < contentH) {
    const sliceH = Math.min(step, contentH - y);

    // 临时切片画布
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = contentW;
    pageCanvas.height = sliceH;

    const ctx = pageCanvas.getContext("2d");
    if (!ctx) break;

    ctx.drawImage(canvas, 0, y, contentW, sliceH, 0, 0, contentW, sliceH);

    const pageImg = pageCanvas.toDataURL("image/jpeg", 0.95);

    // 居中放置
    const drawW = contentW * scaleToFit;
    const drawH = sliceH * scaleToFit;
    const dx = margin + (pageW - drawW) / 2;
    const dy = margin + (pageH - drawH) / 2;

    if (y > 0) pdf.addPage();
    pdf.addImage(pageImg, "JPEG", dx, dy, drawW, drawH, undefined, "FAST");

    y += sliceH;
  }

  pdf.save(filename);
}

