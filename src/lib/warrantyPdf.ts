import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { PDFDocument } from "pdf-lib";
import { WarrantyRecord, safeFileName, getWarrantyPdfUrl } from "./warranty";

async function buildPdfBlob(
  rec: WarrantyRecord,
  cardElement: HTMLElement
): Promise<{ blob: Blob; fileName: string }> {
  const canvas = await html2canvas(cardElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const imgW = canvas.width;
  const imgH = canvas.height;

  const doc = new jsPDF({ unit: "px", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const ratio = pageW / imgW;
  const scaledH = imgH * ratio;
  const finalRatio = scaledH > pageH ? pageH / scaledH : 1;
  const finalW = pageW * finalRatio;
  const finalH = scaledH * finalRatio;
  const offsetX = (pageW - finalW) / 2;

  doc.addImage(imgData, "PNG", offsetX, 0, finalW, finalH);

  const cardBytes = doc.output("arraybuffer");

  const merged = await PDFDocument.create();
  const cardDoc = await PDFDocument.load(cardBytes);
  const cardPages = await merged.copyPages(cardDoc, cardDoc.getPageIndices());
  cardPages.forEach((p) => merged.addPage(p));

  const uniqueModels = Array.from(new Set(rec.systems.map(s => s.modelName)));
  const uniqueUrls = new Set<string>();
  const termsRefs: { url: string; label: string }[] = [];
  uniqueModels.forEach(m => {
    const p = getWarrantyPdfUrl(m);
    if (p && !uniqueUrls.has(p.url)) {
      uniqueUrls.add(p.url);
      termsRefs.push(p);
    }
  });

  for (const termsRef of termsRefs) {
    try {
      const res = await fetch(termsRef.url);
      if (res.ok) {
        const termsBytes = await res.arrayBuffer();
        const termsDoc = await PDFDocument.load(termsBytes);
        const termsPages = await merged.copyPages(termsDoc, termsDoc.getPageIndices());
        termsPages.forEach((p) => merged.addPage(p));
      }
    } catch (err) {
      console.warn(`Terms PDF (${termsRef.label}) could not be merged:`, err);
    }
  }

  const finalBytes = await merged.save();
  const fileName = `${safeFileName(rec.customerName)}_Warranty_Registration.pdf`;
  const blob = new Blob([finalBytes as BlobPart], { type: "application/pdf" });
  return { blob, fileName };
}

export async function downloadWarrantyPdf(
  rec: WarrantyRecord,
  cardElement: HTMLElement
): Promise<string> {
  const { blob, fileName } = await buildPdfBlob(rec, cardElement);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return fileName;
}

export async function shareWarrantyPdfToWhatsApp(
  rec: WarrantyRecord,
  cardElement: HTMLElement,
  message: string
): Promise<void> {
  console.log("shareWarrantyPdfToWhatsApp triggered");
  const { blob, fileName } = await buildPdfBlob(rec, cardElement);
  console.log("PDF Blob generated:", blob.size, "bytes");

  const file = new File([blob], fileName, { type: "application/pdf" });
  console.log("File object created:", file.name, file.type);

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    console.log("Passing file to navigator.share...");
    try {
      await navigator.share({
        title: "Warranty Card",
        text: message,
        files: [file]
      });
      return;
    } catch (err) {
      console.log("navigator.share failed or was cancelled:", err);
    }
  }

  // Fallback: open WhatsApp with text only and directly to the number
  console.log("Falling back to direct WhatsApp link...");
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/919916912323?text=${encoded}`, "_blank");
}
