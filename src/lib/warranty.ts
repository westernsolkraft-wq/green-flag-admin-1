/**
 * Encode/decode the warranty registration record into a URL-safe query string.
 * No backend — the entire record travels in the link.
 */
export interface SystemEntry {
  modelName: string;
  capacity: string;
  serialNumber: string;
}

export interface WarrantyRecord {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  productType: string;
  /** kept for backward-compat / PDF lookup — mirrors systems[0].modelName */
  modelName: string;
  /** kept for backward-compat — mirrors systems[0].serialNumber */
  serialNumber: string;
  /** kept for backward-compat — mirrors systems[0].capacity */
  capacity: string;
  /** number of systems purchased (1-20) */
  quantity: number;
  /** per-system details array */
  systems: SystemEntry[];
  invoiceNumber: string;
  invoiceDate: string;
  dealerName: string;
  dealerPhone: string;
}

export function encodeWarranty(rec: WarrantyRecord): string {
  // base64url-encoded JSON keeps the URL clean and avoids quoting issues
  const json = JSON.stringify(rec);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeWarranty(token: string): WarrantyRecord | null {
  try {
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    const json = decodeURIComponent(escape(atob(padded)));
    return JSON.parse(json) as WarrantyRecord;
  } catch {
    return null;
  }
}

export function getWarrantyPdfUrl(modelName: string): { url: string; label: string } | null {
  switch (modelName) {
    case "Ultra-Tuff":
      return { url: "/all-pdf/3. Warranty Terms - Ultra Tuff.pdf", label: "Warranty Terms — Ultra Tuff" };
    case "Ultra-Tuff PRO":
      return { url: "/all-pdf/1. Warranty Terms - Ultra Tuff - PRO (1).pdf", label: "Warranty Terms — Ultra Tuff PRO" };
    case "Aux Model":
    case "Value-AV":
      return { url: "/all-pdf/2. Warranty Terms - AUX & VALUE.pdf", label: "Warranty Terms — Aux & Value" };
    case "Ultra Tuff - PRO Extd. Warranty":
      return { url: "/all-pdf/Warranty Terms - Ultra Tuff- PRO Extented.pdf", label: "Warranty Terms - Ultra Tuff PRO Extd. Warranty" };
    default:
      return null;
  }
}

export function buildCustomerParagraph(rec: WarrantyRecord): string {
  return `${rec.customerName} has registered warranty for Western Solar ${rec.modelName}, purchased on ${formatDate(rec.invoiceDate)} under Invoice No. ${rec.invoiceNumber}. The system is installed at ${rec.city}, ${rec.state}. Customer contact number is ${rec.phone}${rec.email ? ` and registered email is ${rec.email}` : ""}.`;
}

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
}

export function safeFileName(name: string): string {
  return (name || "Customer").trim().replace(/[^a-zA-Z0-9]+/g, "");
}
