import { ScrollReveal } from "@/components/website/ScrollReveal";
import { useState } from "react";
import { Link } from "react-router-dom";

const initialForm = {
  name: "", company: "", phone: "", email: "", gst: "", message: "",
};

export default function DealerPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const getNameError = (name: string) => {
    if (!name) return "";
    if (/[^a-zA-Z\s]/.test(name)) return "Only alphabets are allowed";
    if (name.trim().length < 5) return "Minimum 5 alphabet characters required";
    return "";
  };

  const getCompanyError = (company: string) => {
    if (!company) return "";
    const trimmed = company.trim();
    if (!/^[a-zA-Z0-9\s&.-]+$/.test(trimmed)) return "Please enter a valid company name";
    if (trimmed.length < 5) return "Please enter a valid company name";
    if (/^\d+$/.test(trimmed)) return "Please enter a valid company name";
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

  const getGstError = (gst: string) => {
    if (!gst) return "";
    const isValidGST = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst.trim().toUpperCase());
    if (!isValidGST) return "Enter Valid GST Number";
    return "";
  };

  const isFormValid = () =>
    getNameError(form.name) === "" && form.name.trim().length > 0 &&
    getCompanyError(form.company) === "" && form.company.trim().length > 0 &&
    getPhoneError(form.phone) === "" && form.phone.trim().length > 0 &&
    getEmailError(form.email) === "" && form.email.trim().length > 0 &&
    getGstError(form.gst) === "" && form.gst.trim().length > 0;

  const validate = () => {
    const e: Record<string, string> = {};
    const nErr = getNameError(form.name);
    if (nErr) e.name = nErr;
    else if (!form.name.trim()) e.name = "Full name is required.";

    const cErr = getCompanyError(form.company);
    if (cErr) e.company = cErr;

    const pErr = getPhoneError(form.phone);
    if (pErr) e.phone = pErr;

    const emErr = getEmailError(form.email);
    if (emErr) e.email = emErr;
    else if (!form.email.trim()) e.email = "Email is required.";

    const gErr = getGstError(form.gst);
    if (gErr) e.gst = gErr;
    else if (!form.gst.trim()) e.gst = "GST number is required.";

    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setSubmitted(true);
    if (!isFormValid()) return;

    const message =
      `Dealer Application:\n\n` +
      `Name: ${form.name}\n` +
      `Company Name: ${form.company}\n` +
      `Mobile: ${form.phone}\n` +
      `Email: ${form.email}\n` +
      `GST Number: ${form.gst}\n` +
      `Message: ${form.message || "—"}`;

    const whatsappUrl = `https://wa.me/919916912323?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  const u = (field: keyof typeof initialForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (field === "gst") value = value.toUpperCase().slice(0, 15);
    if (field === "phone") {
      value = value.slice(0, 10);
    }
    setForm({ ...form, [field]: value });
    if (submitted) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img src="/images/Dealership Banner.jpg" alt="Become a Dealer" className="w-full h-auto block" />
      </section>

      {/* Partnership Info */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "#fff" }}>
        <div className="readable-container px-4">
          <ScrollReveal>
            <div className="text-center mb-8">
              <h2 className="font-bold text-3xl md:text-4xl leading-tight uppercase mb-4" style={{ color: "#000" }}>DEALERSHIP FORM</h2>
              <p className="font-bold" style={{ color: "#003300" }}>Power Your Growth with a Partner You Can Trust</p>
            </div>
            
            <div className="space-y-5 leading-relaxed">
              <p style={{ textAlign: "justify" }}>Western Solar Systems after successfully creating a strong distribution network across our region, we are now extending our operations further. Western Solar Systems welcome you to join our dealer network.</p>
              <p style={{ textAlign: "justify" }}>We provide the wholesale solar product to solar installers and retailers. It is just the right time to start a solar business and make money as global demand for solar products is at an all-time high.</p>
              <p style={{ textAlign: "justify" }}>We understand what it takes to succeed as a solar dealer. Your biggest advantage of joining western solar systems as our dealer is that we share your worries and work closely to help you succeed in your solar business.</p>
              <p style={{ textAlign: "justify" }}>When you succeed, so do we and that's why we remain committed to provide you with the tools and resources to grow your business.</p>

              <h3 className="font-bold text-xl mt-8 mb-4 text-left" style={{ color: "#000" }}>What do we offer to our Dealers?</h3>
              <ol className="space-y-3 text-base text-left" style={{ color: "#000" }}>
                {[
                  "Investment: No Deposits. We rather propose our authorized dealers to invest in maintaining a minimum stock of products.",
                  "Best Pricing: We ensure that our partners receive optimum and competitive pricing.",
                  "Savings on Transportation: Strategically located warehouse for quick delivery and lower costs.",
                  "Advanced Training: Constant training for product and service updates.",
                  "Lead Generations: Business leads support from back office and online partners.",
                  "Marketing support: Materials and promotional support provided.",
                  "Create Network: Support in appointing sub-dealers and freelancers.",
                  "Best Brands: Association with strong solar brands.",
                  "Incentives and Discounts: Regular performance-based rewards.",
                  "Startup Support: Strong support for new entrepreneurs.",
                  "Commercial Projects Support: Help in securing large commercial projects.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold shrink-0" style={{ color: "#003300" }}>{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              <h3 className="font-bold text-xl mt-8 mb-4 text-left" style={{ color: "#000" }}>Requirements to be our authorized dealers:</h3>
              <ol className="space-y-3 text-base text-left" style={{ color: "#000" }}>
                {["Financial Stability", "Registered business premises", "Efficient team"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold shrink-0" style={{ color: "#003300" }}>{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              <p className="text-base mt-8 font-medium text-center" style={{ color: "#000" }}>To become our dealer please fill the form below.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="readable-container px-4">
          <ScrollReveal>
            <h2 className="font-bold text-2xl text-center mb-2" style={{ color: "#000" }}>Dealer Application Form</h2>
            <p className="text-center mb-8" style={{ color: "#000" }}>
              Fill up the form to apply as a dealer or reseller of Western Solar Systems.
            </p>

            <form className="space-y-4 p-6 rounded-lg border" style={{ borderColor: "#003300" }} onSubmit={handleSubmit} noValidate>

              {/* Name + Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.name}
                    onChange={u("name")}
                    placeholder="Enter full name"
                  />
                  {form.name && getNameError(form.name) && <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Company Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.company}
                    onChange={u("company")}
                    placeholder="Enter company name"
                  />
                  {form.company && getCompanyError(form.company) && <p className="text-xs mt-1" style={{ color: "#c00" }}>{getCompanyError(form.company)}</p>}
                </div>
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Mobile Number *</label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.phone}
                    onChange={u("phone")}
                    placeholder="10-digit number"
                  />
                  {form.phone && getPhoneError(form.phone) && <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.email}
                    onChange={u("email")}
                    placeholder="Enter email address"
                  />
                  {form.email && getEmailError(form.email) && <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>}
                </div>
              </div>

              {/* GST Number */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>GST Number *</label>
                <input
                  type="text"
                  required
                  maxLength={15}
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                  value={form.gst}
                  onChange={u("gst")}
                  placeholder="Enter GST number"
                />
                {form.gst && getGstError(form.gst) && <p className="text-xs mt-1" style={{ color: "#c00" }}>{getGstError(form.gst)}</p>}
              </div>

              {/* Message (optional) */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Message <span className="font-normal text-xs" style={{ color: "#888" }}>(optional)</span></label>
                <textarea
                  rows={4}
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                  value={form.message}
                  onChange={u("message")}
                  placeholder="Tell us about your business..."
                />
              </div>

              <button
                type="submit"
                disabled={!isFormValid()}
                className="w-full py-3 rounded font-bold text-sm uppercase disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: "#003300", color: "#FFD700", border: "2px solid #FFD700" }}
              >
                Submit Application
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
