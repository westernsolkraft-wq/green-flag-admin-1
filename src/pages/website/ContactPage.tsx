import { ScrollReveal } from "@/components/website/ScrollReveal";
import { Phone, Mail, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendToWhatsApp } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

import { INDIAN_STATES } from "@/lib/indianStates";

const REGISTERED_ENQUIRY_PHONES_KEY = "wss_enquiry_phones";

function getRegisteredPhones(): string[] {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_ENQUIRY_PHONES_KEY) || "[]");
  } catch {
    return [];
  }
}

function rememberPhone(phone: string) {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(REGISTERED_ENQUIRY_PHONES_KEY) || "[]");
    if (!list.includes(phone)) {
      list.push(phone);
      localStorage.setItem(REGISTERED_ENQUIRY_PHONES_KEY, JSON.stringify(list));
    }
  } catch {
    /* ignore */
  }
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    product: "",
    capacity: "",
    noOfPersons: "",
    sourceOfWater: ""
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const validateLocation = () => {
    let sErr = "";
    let cErr = "";
    const cName = form.city.trim().toLowerCase();
    const sName = form.state.trim().toLowerCase();

    if (!cName && !sName) return { sErr, cErr };

    const matchedState = sName ? INDIAN_STATES.find(s => s.name.toLowerCase() === sName) : null;

    if (sName && !matchedState) {
      sErr = "Incorrect State";
    }

    if (cName) {
      const isValidCity = /^[a-zA-Z\s.-]{3,}$/.test(cName);
      if (!isValidCity) {
        cErr = "Incorrect City";
      }
    }
    return { sErr, cErr };
  };

  const { sErr, cErr } = validateLocation();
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

  const isValidName = (name: string) => getNameError(name) === "" && name.trim().length > 0;
  const isValidPhone = (phone: string) => getPhoneError(phone) === "" && phone.trim().length > 0;
  const isDuplicatePhone = form.phone.trim().length === 10 && getRegisteredPhones().includes(form.phone.trim());

  const isFormValid = () =>
    isValidName(form.name) &&
    isValidPhone(form.phone) &&
    !isDuplicatePhone &&
    form.address.trim().length > 0 &&
    form.city.trim().length > 0 &&
    form.state.trim().length > 0 &&
    sErr === "" &&
    cErr === "" &&
    form.product.length > 0 &&
    form.sourceOfWater.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = form.phone.trim();
    if (getRegisteredPhones().includes(phone)) {
      toast({
        title: "Duplicate enquiry",
        description: "This mobile number has already submitted an enquiry.",
        variant: "destructive",
      });
      return;
    }
    rememberPhone(phone);
    
    const message =
      `Product Enquiry:\n\n` +
      `Name: ${form.name}\n` +
      `Contact No: ${form.phone}\n` +
      `Address: ${form.address}\n` +
      `City: ${form.city}\n` +
      `State: ${form.state}\n` +
      `Product: ${form.product}\n` +
      `Capacity: ${form.capacity || "-"}\n` +
      `No of Persons: ${form.noOfPersons || "-"}\n` +
      `Source of Water: ${form.sourceOfWater}`;

    const whatsappUrl = `https://wa.me/919916912323?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({
      name: "", phone: "", address: "", city: "", state: "",
      product: "", capacity: "", noOfPersons: "", sourceOfWater: ""
    });
  };

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let val = e.target.value;
    if (field === "phone") {
      val = val.slice(0, 10);
    }
    setForm({ ...form, [field]: val });
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Google Map Full Width */}
      <section>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.5!2d74.5007!3d15.8497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf65f8a1e1b00f%3A0x2e2cf1234abcdef!2sWESTERN+SOLAR+SYSTEMS!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" title="Western Solar Systems Location"
        />
      </section>

      {/* Contact Section */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            
            {/* Left Column: Girl Image + Contact Info */}
            <div className="flex flex-col space-y-8">
              <div className="flex justify-center md:justify-start">
                <img src="/images/service-girl.png" alt="Contact Us" className="max-w-xs md:max-w-sm" loading="lazy" />
              </div>

              {/* Office addresses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg shadow-sm border border-gray-100 bg-gray-50">
                  <h4 className="font-bold text-sm mb-1" style={{ color: "#003300" }}>Head Office</h4>
                  <p className="text-sm text-gray-700">CTS 3368/1, Opp RLS College, College Road, Belgaum - 590002, Karnataka</p>
                </div>
                <div className="p-4 rounded-lg shadow-sm border border-gray-100 bg-gray-50">
                  <h4 className="font-bold text-sm mb-1" style={{ color: "#003300" }}>Bangalore</h4>
                  <p className="text-sm text-gray-700">Bangalore, Karnataka</p>
                </div>
                <div className="p-4 rounded-lg shadow-sm border border-gray-100 bg-gray-50">
                  <h4 className="font-bold text-sm mb-1" style={{ color: "#003300" }}>Goa</h4>
                  <p className="text-sm text-gray-700">Tivim, Goa - 403502</p>
                </div>
                <div className="p-4 rounded-lg shadow-sm border border-gray-100 bg-gray-50">
                  <h4 className="font-bold text-sm mb-1" style={{ color: "#003300" }}>Kolhapur</h4>
                  <p className="text-sm text-gray-700">Tarabai Park, Kolhapur - 416003</p>
                </div>

                <div className="p-4 rounded-lg shadow-sm border border-gray-100 bg-gray-50 sm:col-span-2">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-full bg-[#003300]/10">
                      <Phone size={16} style={{ color: "#003300" }} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Sales</div>
                      <div className="text-sm font-bold text-gray-900">0831-4211109</div>
                      <div className="text-sm text-gray-600">sales@westernsolarsystems.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                    <div className="p-2 rounded-full bg-[#003300]/10">
                      <Phone size={16} style={{ color: "#003300" }} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Services</div>
                      <div className="text-sm font-bold text-gray-900">0831-4204455</div>
                      <div className="text-sm text-gray-600">support@westernsolarsystems.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Title + Intro + Form */}
            <div className="flex flex-col justify-center">
              <h2 className="font-bold text-3xl md:text-4xl mb-4" style={{ color: "#003300" }}>Contact Western Solar Systems</h2>
              <p className="text-base mb-8 leading-relaxed text-gray-600" style={{ textAlign: "justify" }}>
                If you would like more information on our range of solar products, or would simply like to ask a question, please complete the form below. You may also choose to contact us by phone for added convenience.
              </p>

              {/* Contact Form */}
              <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
                <h3 className="font-bold text-xl mb-6 text-center" style={{ color: "#003300" }}>PRODUCT ENQUIRY FORM</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                      <input type="text" placeholder="Enter full name" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.name} onChange={updateField("name")} />
                      {form.name && getNameError(form.name) && (
                        <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number *</label>
                      <input type="tel" placeholder="10-digit number" inputMode="numeric" maxLength={10} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.phone} onChange={updateField("phone")} />
                      {form.phone && getPhoneError(form.phone) && (
                        <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                      )}
                      {isDuplicatePhone && (
                        <p className="text-xs mt-1" style={{ color: "#c00" }}>This mobile number has already submitted an enquiry.</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                    <input type="text" placeholder="Enter complete address" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.address} onChange={updateField("address")} />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                      <input type="text" placeholder="Enter city" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.city} onChange={updateField("city")} />
                      {cErr && <p className="text-xs mt-1" style={{ color: "#c00" }}>{cErr}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                      <input type="text" placeholder="Enter state" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.state} onChange={updateField("state")} />
                      {sErr && <p className="text-xs mt-1" style={{ color: "#c00" }}>{sErr}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product *</label>
                    <select required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none bg-white transition-all" value={form.product} onChange={updateField("product")}>
                      <option value="">-- Select Product --</option>
                      <option value="Solar Water Heater">Solar Water Heater</option>
                      <option value="Heat Pump">Heat Pump</option>
                      <option value="Solar Power Plant">Solar Power Plant</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                      <input type="text" placeholder="Enter capacity" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.capacity} onChange={updateField("capacity")} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">No of Persons</label>
                      <input type="number" placeholder="Number of persons" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none transition-all" value={form.noOfPersons} onChange={updateField("noOfPersons")} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Source of Water *</label>
                    <select required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003300] focus:border-transparent outline-none bg-white transition-all" value={form.sourceOfWater} onChange={updateField("sourceOfWater")}>
                      <option value="">-- Select Source of Water --</option>
                      <option value="Municipal / Corporation Water">Municipal / Corporation Water</option>
                      <option value="Borewell">Borewell</option>
                      <option value="Well">Well</option>
                    </select>
                  </div>

                  <button type="submit" disabled={!isFormValid()} className="w-full py-3.5 rounded-lg font-bold text-sm uppercase transition-transform hover:-translate-y-0.5 mt-2 disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300", color: "#FFD700", boxShadow: "0 4px 14px rgba(0,51,0,0.2)" }}>
                    SEND ENQUIRY
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Dealer + Feedback Section */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-lg overflow-hidden" style={{ borderColor: "#003300" }}>
              <div className="py-3 px-4 text-center" style={{ backgroundColor: "#003300" }}>
                <h3 className="font-bold text-white">Become a Reseller Or Dealer</h3>
              </div>
              <div className="p-6">
                <p className="text-base mb-6" style={{ color: "#000", textAlign: "justify" }}>
                  If you or your company is interested in becoming a dealer of Western Solar Systems, we'd like to hear from you.
                </p>
                <Link
                  to="/dealer"
                  className="inline-block px-6 py-2.5 rounded font-bold text-sm uppercase"
                  style={{ backgroundColor: "#003300", color: "#FFD700", border: "2px solid #FFD700" }}
                >
                  PLEASE CLICK HERE
                </Link>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden" style={{ borderColor: "#003300" }}>
              <div className="py-3 px-4 text-center" style={{ backgroundColor: "#003300" }}>
                <h3 className="font-bold text-white">Existing Customers Feedback</h3>
              </div>
              <div className="p-6">
                <p className="text-base mb-6" style={{ color: "#000", textAlign: "justify" }}>
                  Dear Customer, We thank you for choosing us. We appreciate your business and value as a customer. To help us continue our high quality of services we request you to leave us your valuable feedback.
                </p>
                <Link
                  to="/feedback"
                  className="inline-block px-6 py-2.5 rounded font-bold text-sm uppercase"
                  style={{ backgroundColor: "#003300", color: "#FFD700", border: "2px solid #FFD700" }}
                >
                  PLEASE CLICK HERE TO GIVE YOUR FEEDBACKS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
