import { ScrollReveal } from "@/components/website/ScrollReveal";

const CAPACITIES = ["100 LPD", "150 LPD", "200 LPD", "250 LPD", "300 LPD", "500 LPD"] as const;
import { Wrench, RotateCcw, Shield, ClipboardCheck, Beaker, FileText, Zap, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const GALLERY_IMAGES = [
  "/ser/ser-1.jpg",
  "/ser/ser-2.jpg",
  "/ser/ser-3.jpg",
  "/ser/ser-4.jpg",
];

const thermalServices = [
  { title: "1. Installation of New Solar Thermal Systems", text: "Our team of expertise are capable to install any make or model, domestic or commercial solar thermal systems.", icon: Wrench },
  { title: "2. Shifting of Existing Solar Thermal Systems", text: "Our team of expertise are capable to dismantle, shift and re-install any make or model, domestic or commercial solar thermal systems from one location to another", icon: RotateCcw },
  { title: "3. Preventive Maintenance", text: "Preventing problems from occurring is far cheaper than fixing them after they're discovered. The same thing is true when it comes to your solar energy system and this is suggested to be done once a year. A thorough inspection is conducted, minor repairs are carried out if required and the system is reset for better performance and extends the life of the system", icon: Shield },
  { title: "4. Comprehensive Service Package for Solar Thermal Systems", text: "In this process the entire system is dismantled, meticulously cleaned and re-assembled after the procedure is completed. This process has to be done only by trained and qualified technicians else minor mistakes can create havoc. We do this process for different thermal systems like:\n\nA. Flat Plate Collector (FPC) Solar Water Heater Systems\nB. Evacuated Tube Collector (ETC) Solar Water Heater Systems\nC. Heat Pump based water heating solutions and Hybrid Solar Water Heater Systems", icon: ClipboardCheck },
  { title: "5. Comprehensive Service Package with Exclusive Chemicals and Breaching Process", text: "There are blockages caused in solar thermal circulations systems due to hard water conditions. These have to be cleared through different processes. Our expertise lies in this process; we conduct different procedure based on the amount of scale formation:\n\na) Minor blockages in the circulation circuit can be removed through the normal circulation of our exclusive chemicals.\nb) Major blockages in the circulation have to be removed through the de-scaling process through forced circulation or if required through a meticulous process of breaching and drilling in copper fins to clear blockages", icon: Beaker },
  { title: "6. Annual Maintenance for your systems", text: "We take AMC for all sorts of solar thermal systems for details please feel free to call us.", icon: FileText },
];

const powerServices = [
  { title: "1. Installation of New Power Conversion Systems", text: "Our team of experts is capable to install any make or model, domestic or commercial solar power conversion systems.", icon: Wrench },
  { title: "2. Shifting of Existing Power Conversion Systems", text: "Our team of experts is capable to dismantle, shift and re-install any make or model, domestic or commercial solar power conversion systems from one location to another.", icon: RotateCcw },
  { title: "3. Preventive Maintenance", text: "Preventing problems from occurring is far cheaper than fixing them after they're discovered. The same thing is true when it comes to your solar energy system and this is suggested to be done once a year. A thorough inspection is conducted, minor repairs are carried out if required and the system is reset for better performance and extends the life of the system", icon: Shield },
  { title: "4. Comprehensive Service Package for Solar Power Conversion Systems", text: "This process has to be done only by trained and qualified technicians else minor mistakes can create havoc. This process is important and recommended to done once a year to enhance the performance of the system. We do the following process:\n\na) Module Cleaning- Cleaning modules, using clean fresh water with soft brush abrasion on problematic areas only.\nb) Emergency Maintenance- Replacement of any system component that fails or hinders the performance of the system due to normal wear and tear.\nc) System Re-Commissioning and Optimization- Inspection of all outdoor combiner and junction boxes for water and debris.\nd) Replacing the damaged panels, if any\ne) The electrical system is checked to ensure that your solar system is performing properly and make corrections if is not.", icon: ClipboardCheck },
];

const initialForm = {
  serviceType: "New Installation",
  name: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  email: "",
  phone: "",
  capacity: "" as string,
  brandName: "",
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<"thermal" | "power">("thermal");
  const [showFullContent, setShowFullContent] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

  const getBrandNameError = (brandName: string) => {
    if (!brandName) return "";
    if (/[^a-zA-Z\s]/.test(brandName)) return "Only alphabets are allowed";
    if (brandName.trim().length < 5) return "Minimum 5 alphabet characters required";
    return "";
  };

  const getAddressError = (address: string) => {
    if (!address) return "";
    if (address.trim().length < 50) return `Address must be at least 50 characters (${50 - address.trim().length} more needed)`;
    return "";
  };

  const isFormValid = () =>
    getNameError(form.name) === "" && form.name.trim().length > 0 &&
    getPhoneError(form.phone) === "" && form.phone.trim().length > 0 &&
    getEmailError(form.email) === "" && form.email.trim().length > 0 &&
    getAddressError(form.address) === "" && form.address.trim().length >= 50 &&
    form.landmark.trim().length > 0 &&
    form.city.trim().length > 0 &&
    form.state.trim().length > 0 &&
    form.pincode.trim().length > 0 &&
    form.capacity.trim().length > 0 &&
    getBrandNameError(form.brandName) === "" && form.brandName.trim().length > 0;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    else {
      const err = getNameError(form.name);
      if (err) e.name = err;
    }

    if (!form.phone.trim()) e.phone = "Phone is required.";
    else {
      const err = getPhoneError(form.phone);
      if (err) e.phone = err;
    }

    if (!form.email.trim()) e.email = "Email is required.";
    else {
      const err = getEmailError(form.email);
      if (err) e.email = err;
    }

    if (!form.address.trim()) e.address = "Address is required.";
    else {
      const err = getAddressError(form.address);
      if (err) e.address = err;
    }

    if (!form.landmark.trim()) e.landmark = "Landmark is required.";
    if (!form.city.trim()) e.city = "City is required.";
    if (!form.state.trim()) e.state = "State is required.";
    if (!form.pincode.trim()) e.pincode = "Pin Code is required.";
    if (!form.serviceType) e.serviceType = "Please select a service type.";
    if (!form.capacity.trim()) e.capacity = "System capacity is required.";

    if (!form.brandName.trim()) e.brandName = "Brand name is required.";
    else {
      const err = getBrandNameError(form.brandName);
      if (err) e.brandName = err;
    }
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setSubmitted(true);
    if (!isFormValid()) return;

    const message =
      `Service Request:\n\n` +
      `Name: ${form.name}\n` +
      `Mobile: ${form.phone}\n` +
      `Email: ${form.email}\n` +
      `Service Type: ${form.serviceType}\n` +
      `System Capacity: ${form.capacity}\n` +
      `Brand Name: ${form.brandName}\n` +
      `Address: ${form.address}\n` +
      `Landmark: ${form.landmark}\n` +
      `City: ${form.city}\n` +
      `State: ${form.state}\n` +
      `Pin Code: ${form.pincode}`;

    const whatsappUrl = `https://wa.me/919916912323?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  const u = (field: keyof typeof initialForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let value = e.target.value;
    if (field === "phone") {
      value = value.slice(0, 10);
    }
    setForm({ ...form, [field]: value });
    if (submitted) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <img src="/images/Service Banner.png" alt="Solar Services" className="w-full h-auto block" />
      </section>

      {/* Intro - Professional split layout with exact content */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "#fff" }}>
        <div className="readable-container px-4">
          <div className="text-center">
            <ScrollReveal>
              <div className="space-y-6">
                <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-2" style={{ backgroundColor: "rgba(0,51,0,0.1)", color: "#003300" }}>
                  Expert Solutions
                </div>
                <h2 className="font-bold text-3xl md:text-4xl leading-tight uppercase" style={{ color: "#000" }}>
                  INSTALLATION AND <span style={{ color: "#003300" }}>MAINTENANCE</span> SERVICE
                </h2>
                
                <div className="space-y-5 leading-relaxed">
                  <p className="font-bold" style={{ color: "#003300" }}>Reliable Service. Lasting Performance. Complete Peace of Mind.</p>
                  
                  <p style={{ textAlign: "justify" }}>
                    At Western Solar Systems, customer satisfaction has always been our highest priority, driven by our commitment to delivering swift, reliable, and effective service. We understand each customer’s requirements and provide customized solutions to their specific needs. Our dedicated in-house service center, managed by highly qualified and well-trained engineers, enables us to offer prompt and dependable support. With over a decade of experience in installation, maintenance, and service, we remain well-versed in the latest advancements across solar thermal and solar power conversion systems, ensuring efficient and lasting performance for every client.
                  </p>

                  <p style={{ textAlign: "justify" }}>
                    We install, maintain, and repair solar systems of every make and model, ensuring reliable performance and long-term efficiency. We use only genuine and original spare parts to maintain superior quality, durability, and system integrity, as we never compromise on substitute alternatives.
                  </p>

                  <p style={{ textAlign: "justify" }}>
                    Solar energy systems require periodic inspections, preventive maintenance, and timely repairs to operate at peak efficiency and maximize their lifespan. Regular servicing also helps prevent scaling, corrosion, freezing, and minor damages, protecting the system from costly breakdowns and ensuring uninterrupted performance.
                  </p>

                  <p style={{ textAlign: "justify" }}>
                    We provide high-quality service and maintenance solutions designed to protect your solar investment with utmost care and at highly competitive prices. Our commitment to excellence extends to the use of only genuine, high-quality spare parts at affordable prices. Whether your solar water heating system requires routine maintenance, repairs, or servicing, our expert team ensures a smooth and transparent process.
                  </p>

                  <p style={{ textAlign: "justify" }}>
                    Simply reach out to us for your service or maintenance requirements, and our team will guide you through a transparent process, including clear pricing and efficient execution tailored to your system needs.
                  </p>

                  <p style={{ textAlign: "justify" }}>
                    <b>Please note:</b> Our services are currently available only in select cities across Karnataka, Maharashtra, and Goa, and our in-house service team will contact you on the registered mobile number after you submit the form to proceed further.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service Request Form */}
      <section className="py-16" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <h2 className="font-bold text-2xl text-center mb-8" style={{ color: "#000" }}>
              Request Maintenance Service
            </h2>
            <form className="p-8 rounded-2xl bg-white border border-gray-200 space-y-4" onSubmit={handleSubmit} noValidate>

              {/* Service Type */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Service Type *</label>
                <select
                  className="w-full mt-1 h-10 rounded-md border border-gray-300 bg-white px-3 text-sm"
                  value={form.serviceType}
                  onChange={u("serviceType")}
                >
                  <option>New Installation</option>
                  <option>Shifting of Systems</option>
                  <option>General Services</option>
                  <option>Comprehensive Service</option>
                </select>
                {errors.serviceType && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.serviceType}</p>}
              </div>

              {/* Full Name */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                  value={form.name}
                  onChange={u("name")}
                  required
                />
                {(form.name && getNameError(form.name)) || errors.name ? (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name) || errors.name}</p>
                ) : null}
              </div>

              {/* Mobile + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Mobile No *</label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.phone}
                    onChange={u("phone")}
                    required
                  />
                  {(form.phone && getPhoneError(form.phone)) || errors.phone ? (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone) || errors.phone}</p>
                  ) : null}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Email ID *</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.email}
                    onChange={u("email")}
                    required
                  />
                  {(form.email && getEmailError(form.email)) || errors.email ? (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email) || errors.email}</p>
                  ) : null}
                </div>
              </div>

              {/* System Capacity + Brand Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Capacity (LPD) *</label>
                  <select
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={form.capacity}
                    onChange={u("capacity")}
                  >
                    <option value="">-- Select Capacity --</option>
                    {CAPACITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.capacity && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.capacity}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Brand Name of System *</label>
                  <input
                    type="text"
                    placeholder="Enter brand name"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.brandName}
                    onChange={u("brandName")}
                    required
                  />
                  {(form.brandName && getBrandNameError(form.brandName)) || errors.brandName ? (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getBrandNameError(form.brandName) || errors.brandName}</p>
                  ) : null}
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>
                  Address *{" "}
                  <span className="font-normal text-xs" style={{ color: form.address.trim().length >= 50 ? "#003300" : "#888" }}>
                    ({form.address.trim().length}/50 characters minimum)
                  </span>
                </label>
                <textarea
                  placeholder="Your full address (minimum 50 characters)"
                  rows={2}
                  className="w-full mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
                  value={form.address}
                  onChange={u("address")}
                  required
                />
                {(form.address && getAddressError(form.address)) || errors.address ? (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getAddressError(form.address) || errors.address}</p>
                ) : null}
              </div>

              {/* Landmark */}
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Landmark *</label>
                <input
                  type="text"
                  placeholder="Nearby landmark"
                  className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                  value={form.landmark}
                  onChange={u("landmark")}
                  required
                />
                {errors.landmark && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.landmark}</p>}
              </div>

              {/* City + State + Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>City *</label>
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.city}
                    onChange={u("city")}
                    required
                  />
                  {errors.city && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.city}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>State *</label>
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.state}
                    onChange={u("state")}
                    required
                  />
                  {errors.state && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.state}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Pin Code *</label>
                  <input
                    type="text"
                    placeholder="Pin Code"
                    className="w-full mt-1 h-10 rounded-md border border-gray-300 px-3 text-sm"
                    value={form.pincode}
                    onChange={u("pincode")}
                    required
                  />
                  {errors.pincode && <p className="text-xs mt-1" style={{ color: "#c00" }}>{errors.pincode}</p>}
                </div>
              </div>

              <p className="text-xs italic leading-relaxed" style={{ color: "#003300", textAlign: "justify" }}>
                <b>Please note:</b> •Our services are currently available only in select cities across Karnataka, Maharashtra, and Goa, and our in-house service team will contact you on the registered mobile number after you submit the form to proceed further.
              </p>
              <Button type="submit" disabled={!isFormValid()} className="w-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300", color: "#FFD700" }}>Submit Request</Button>
            </form>
          </ScrollReveal>
        </div>
      </section>



      {/* Auto Rotating Images Section - Faster */}
      <section className="py-16 overflow-hidden" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-bold text-2xl text-center mb-8" style={{ color: "#000" }}>
              Our Work Gallery
            </h2>
          </ScrollReveal>
          <div className="relative">
            <div className="flex animate-scroll-brands-fast items-center">
              {[...GALLERY_IMAGES, ...GALLERY_IMAGES, ...GALLERY_IMAGES].map((img, i) => (
                <div key={i} className="flex-shrink-0 mx-3">
                  <img
                    src={img}
                    alt={`Solar installation ${i + 1}`}
                    onClick={() => setSelectedImage(img)}
                    className="h-56 w-56 md:h-72 md:w-72 rounded-xl object-cover shadow-sm cursor-pointer hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Popup Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button 
              className="absolute -top-12 right-0 text-white hover:text-gray-300 p-2 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <img 
              src={selectedImage} 
              alt="Work Gallery Preview" 
              className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
