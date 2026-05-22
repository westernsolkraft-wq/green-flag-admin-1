import { ScrollReveal } from "@/components/website/ScrollReveal";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendToWhatsApp } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { formatDate } from "@/lib/warranty";

export default function FeedbackPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    invoiceNo: "",
    invoiceDate: "",
    feedback: "",
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const getNameError = (name: string) => {
    if (!name) return "";
    if (/[^a-zA-Z\s]/.test(name)) return "Only alphabets are allowed";
    if (name.trim().length < 5) return "Minimum 5 alphabet characters required";
    return "";
  };

  const getPhoneError = (phone: string) => {
    if (!phone) return "";
    if (/[^\d]/.test(phone)) return "Only numbers are allowed";
    if (phone.length < 10) return "Please enter exactly 10 digits";
    return "";
  };

  const getEmailError = (email: string) => {
    if (!email) return "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address";
    return "";
  };

  const isValidName = (name: string) => getNameError(name) === "" && name.trim().length > 0;
  const isValidPhone = (phone: string) => getPhoneError(phone) === "" && phone.trim().length > 0;
  const isValidEmail = (email: string) => getEmailError(email) === "";
  const isValidInvoice = (val: string) => /^[wW][sS]\/\d+$/.test(val.trim());
  const isValidDate = (date: string) => {
    if (!date) return false;
    const parsed = Date.parse(date);
    return !isNaN(parsed) && parsed <= Date.now();
  };

  const isFormValid = () =>
    isValidName(form.name) &&
    isValidPhone(form.phone) &&
    isValidEmail(form.email) &&
    isValidInvoice(form.invoiceNo) &&
    isValidDate(form.invoiceDate) &&
    form.feedback.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    sendToWhatsApp({
      Type: "Customer Feedback",
      Name: form.name,
      Phone: form.phone,
      Email: form.email,
      "Invoice No": form.invoiceNo,
      "Date of Invoice": formatDate(form.invoiceDate),
      Feedback: form.feedback,
    });
    toast({ title: "Thank you!", description: "Your feedback has been sent." });
    setForm({ name: "", phone: "", email: "", invoiceNo: "", invoiceDate: "", feedback: "" });
  };

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let val = e.target.value;
    if (field === "phone") {
      val = val.slice(0, 10);
    }
    setForm({ ...form, [field]: val });
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img src="/images/hero-slide3.jpg" alt="Customer Feedback" className="w-full h-auto block" />
      </section>

      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 mb-6 font-medium hover:underline" style={{ color: "#003300" }}>
              <ArrowLeft size={16} /> Back
            </button>

            <p className="text-center text-base mb-8" style={{ color: "#000" }}>
              We value your feedback. Please share your experience with Western Solar Systems.
            </p>

            <form className="space-y-4 p-6 rounded-lg border bg-gray-50/50" style={{ borderColor: "#003300" }} onSubmit={handleSubmit}>
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                  value={form.name}
                  onChange={updateField("name")}
                />
                {form.name && getNameError(form.name) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit number"
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={form.phone}
                    onChange={updateField("phone")}
                  />
                  {form.phone && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Email</label>
                  <input
                    type="email"
                    placeholder="Email address (optional)"
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={form.email}
                    onChange={updateField("email")}
                  />
                  {form.email && getEmailError(form.email) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Invoice No *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ABCD/1234"
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={form.invoiceNo}
                    onChange={updateField("invoiceNo")}
                  />
                  {form.invoiceNo && !isValidInvoice(form.invoiceNo) && (
                    <p className="text-xs mt-1 text-red-600">Enter invoice number like ABCD/1234</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Date of Invoice *</label>
                  <input
                    type="date"
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white text-gray-700"
                    value={form.invoiceDate}
                    onChange={updateField("invoiceDate")}
                  />
                  {form.invoiceDate && !isValidDate(form.invoiceDate) && (
                    <p className="text-xs mt-1 text-red-600">Must be a valid past or present date</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Your Feedback *</label>
                <textarea
                  rows={5}
                  required
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                  value={form.feedback}
                  onChange={updateField("feedback")}
                  placeholder="Share your experience..."
                />
              </div>

              <button
                type="submit"
                disabled={!isFormValid()}
                className="w-full py-3 rounded font-bold text-sm uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-yellow-400 hover:text-black"
                style={{ backgroundColor: "#003300", color: "#FFD700", border: "2px solid #FFD700" }}
              >
                Submit Feedback
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
