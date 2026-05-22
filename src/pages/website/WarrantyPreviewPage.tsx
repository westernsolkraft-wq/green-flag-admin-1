import { useMemo, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Download, MessageCircle, FileText, X, ExternalLink } from "lucide-react";
import { ScrollReveal } from "@/components/website/ScrollReveal";
import { useToast } from "@/hooks/use-toast";
import WarrantyCertificate from "@/components/WarrantyCertificate";
import {
  decodeWarranty,
  formatDate,
  getWarrantyPdfUrl,
} from "@/lib/warranty";
import { downloadWarrantyPdf } from "@/lib/warrantyPdf";

const REGISTERED_PHONES_KEY = "wss_registered_phones";



export default function WarrantyPreviewPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [downloading, setDownloading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const token = params.get("d") || "";
  const rec = useMemo(() => decodeWarranty(token), [token]);
  
  const pdfs = useMemo(() => {
    if (!rec || !rec.systems) return [];
    const uniqueModels = Array.from(new Set(rec.systems.map(s => s.modelName)));
    const uniqueUrls = new Set<string>();
    const result: { url: string; label: string }[] = [];
    uniqueModels.forEach(m => {
      const p = getWarrantyPdfUrl(m);
      if (p && !uniqueUrls.has(p.url)) {
        uniqueUrls.add(p.url);
        result.push(p);
      }
    });
    return result;
  }, [rec]);

  if (!rec) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4" style={{ fontFamily: "Cambria, serif" }}>
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold mb-3" style={{ color: "#003300" }}>Invalid warranty link</h1>
          <p className="text-sm mb-6" style={{ color: "#000" }}>
            The warranty preview link is missing or corrupted. Please register again.
          </p>
          <Link to="/online-warranty" className="inline-block px-6 py-2.5 rounded font-bold text-sm" style={{ backgroundColor: "#003300", color: "#FFD700" }}>
            Go to Warranty Form
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const fileName = await downloadWarrantyPdf(rec, cardRef.current);
      toast({ title: "Download started", description: fileName });
    } catch (err) {
      console.error(err);
      toast({ title: "Download failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setDownloading(false);
    }
  };

  async function shortenUrl(url: string): Promise<string> {
    try {
      const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
      if (res.ok) return await res.text();
    } catch {
      /* ignore – fall back to original URL */
    }
    return url;
  }

  const handleSubmit = async () => {
    if (!cardRef.current) return;
    setSubmitting(true);
    try {
      // Build short link to the warranty preview page
      // (this page shows: certificate at top + T&C PDF below — same content as the downloaded PDF)
      const previewLink = `${window.location.origin}/warranty-preview?d=${token}`;
      const shortPreview = await shortenUrl(previewLink);

      // Build WhatsApp message
      const message =
        `Warranty Registration - Western Solar Systems\n\n` +
        `Customer: ${rec.customerName}\n` +
        `Customer Number: ${rec.phone}\n` +
        `Model: ${rec.modelName}\n` +
        `Capacity: ${rec.capacity}\n` +
        `Invoice Date: ${formatDate(rec.invoiceDate)}\n\n` +
        `View Warranty Card:\n${shortPreview}\n\n` +
        `Thank you for choosing Western Solar Systems.`;

      // Open WhatsApp directly to owner number
      const phone = "919916912323";
      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");

    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img src="/images/Warranty Reg-2.jpg" alt="Warranty Registration" className="w-full h-auto block" />
      </section>

      {/* Back button container */}
      <div className="readable-container px-4 pt-8" style={{ backgroundColor: "#f9f9f9" }}>
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      {/* Certificate Layout - Pixel-Perfect Component */}
      <section style={{ background: '#f9f9f9', padding: '32px 0', minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <WarrantyCertificate {...rec} state={rec.state} pincode={rec.pincode} quantity={rec.quantity} systems={rec.systems} cardRef={cardRef} />
      </section>

      {/* Model Terms PDF — clickable cards open half-screen modal */}
      {pdfs.length > 0 && (
        <section className="py-8" style={{ backgroundColor: "#f9f9f9" }}>
          <div className="readable-container px-4 space-y-4">
            {pdfs.map((pdf, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => navigate(`/view-pdf?url=${encodeURIComponent(pdf.url)}&title=${encodeURIComponent(pdf.label)}`)}
                className="w-full text-left bg-white border rounded-lg p-4 flex items-center justify-between gap-4 hover:shadow-md transition-shadow"
                style={{ borderColor: "#003300" }}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded p-2" style={{ backgroundColor: "#003300" }}>
                    <FileText size={20} style={{ color: "#FFD700" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base md:text-lg" style={{ color: "#003300" }}>{pdf.label}</h3>
                    <p className="text-xs md:text-sm" style={{ color: "#555" }}>Click to view full terms &amp; conditions</p>
                  </div>
                </div>
                <span className="text-xs uppercase font-bold px-3 py-1.5 rounded shrink-0" style={{ backgroundColor: "#FFD700", color: "#003300" }}>
                  View PDF
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Action buttons */}
      <section className="py-10" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4 max-w-2xl space-y-3">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="w-full py-3 rounded font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ backgroundColor: "#FFD700", color: "#003300", border: "2px solid #003300" }}
          >
            <Download size={18} />
            {downloading ? "Preparing PDF…" : "Download Digital Warranty Card"}
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full py-3 rounded font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ backgroundColor: "#003300", color: "#FFD700" }}
          >
            <MessageCircle size={18} />
            {submitting ? "Submission in process..." : "Submit Warranty"}
          </button>
        </div>
      </section>
    </div>
  );
}

