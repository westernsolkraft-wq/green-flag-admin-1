// Western Solar Systems WhatsApp number
const WHATSAPP_NUMBER = "919916912323";
export const SALES_EMAIL = "westernsolkraft@gmail.com";
export const WHATSAPP_DISPLAY = "+91 9916912323";

/**
 * Open a WhatsApp chat using the wa.me short-link format (works on
 * desktop + iOS Safari + Android Chrome without the api.whatsapp.com
 * "blocked" warning). Falls back to location.href when window.open is
 * blocked by a popup-blocker.
 */
function openWhatsApp(text: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    // Popup blocked — navigate the current tab so the user still reaches WhatsApp.
    window.location.href = url;
  }
}

export function sendToWhatsApp(data: Record<string, string>) {
  const lines = ["Hello, I have submitted an enquiry:"];
  for (const [key, value] of Object.entries(data)) {
    if (value && value.trim()) {
      lines.push(`${key}: ${value.trim()}`);
    }
  }
  openWhatsApp(lines.join("\n"));
}

/** Send a free-form, already-formatted paragraph message to WhatsApp. */
export function sendWhatsAppMessage(message: string) {
  openWhatsApp(message);
}

export function sendToEmail(subject: string, data: Record<string, string>, customerEmail?: string) {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(data)) {
    if (value && value.trim()) {
      lines.push(`${key}: ${value.trim()}`);
    }
  }
  const body = encodeURIComponent(lines.join("\n"));
  const subj = encodeURIComponent(subject);
  const cc = customerEmail && customerEmail.trim() ? `&cc=${encodeURIComponent(customerEmail.trim())}` : "";
  window.open(`mailto:${SALES_EMAIL}?subject=${subj}${cc}&body=${body}`, "_blank");
}
