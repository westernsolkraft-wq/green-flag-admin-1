import { useParams, Link, useNavigate } from "react-router-dom";
import { ScrollReveal } from "@/components/website/ScrollReveal";
import { ArrowLeft, Download, MessageCircle, CheckCircle, Award, X } from "lucide-react";
import { useState } from "react";
import { sendToWhatsApp } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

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
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Please enter a valid email address";
  }
  return "";
};

const isEnquiryFormValid = (name: string, phone: string, email: string) =>
  name.trim().length > 0 &&
  getNameError(name) === "" &&
  phone.trim().length > 0 &&
  getPhoneError(phone) === "" &&
  getEmailError(email) === "";

interface ProductModel {
  name: string;
  slug: string;
  image: string;
  description: string;
  features: string[];
  benefits?: string[];
  availableLiters?: string[];
  pdfUrl?: string;
}

interface ProductCategory {
  title: string;
  image: string;
  description: string;
  models: ProductModel[];
}

const installationImages = [
  "/scroll-all/30sys-WSS (17).jpg",
  "/scroll-all/30sys-WSS (48).jpg",
  "/scroll-all/30sys-WSS (74).jpg",
  "/scroll-all/8.jpg",
  "/scroll-all/Kali Ambrai (5).jpg",
  "/scroll-all/kapil (6).jpg",
  "/scroll-all/Project 30 WSS (10).jpg",
  "/scroll-all/Project 30 WSS (17).jpg",
  "/scroll-all/Project 30 WSS (18).jpg",
  "/scroll-all/Project 30 WSS (22).jpg",
  "/scroll-all/Project 30 WSS (24).jpg",
  "/scroll-all/Project 30 WSS (26).jpg",
  "/scroll-all/Project 30 WSS (33).jpg",
  "/scroll-all/Project 30 WSS (8).jpg",
  "/scroll-all/Project 30 WSS (9).jpg",
  "/scroll-all/Project 5 200L (3).jpeg",
  "/scroll-all/Project 5 200L (4).jpeg",
  "/scroll-all/RK builders (12).jpg",
  "/scroll-all/scroll-1.jpg",
  "/scroll-all/scroll-2.jpg",
  "/scroll-all/scroll-3.jpg",
  "/scroll-all/scroll-4.jpg"
];

const ultraInstallationImages = [
  "/scroll-all1/ee5.jpeg",
  "/scroll-all1/IMG_3413.JPG",
  "/scroll-all1/see1.jpeg",
  "/scroll-all1/see10.jpg",
  "/scroll-all1/see11.jpg",
  "/scroll-all1/see2.jpeg",
  "/scroll-all1/see3.jpeg",
  "/scroll-all1/see4.jpeg",
  "/scroll-all1/see5.jpeg",
  "/scroll-all1/see7.jpeg",
  "/scroll-all1/see8.jpg",
  "/scroll-all1/see9.jpg",
  "/scroll-all1/TDAQ2826.JPG"
];

const fpcImages = [
  "/scroll-fpc/fpc-1.jpg",
  "/scroll-fpc/fpc-2.jpg",
  "/scroll-fpc/fpc-3.jpg",
  "/scroll-fpc/fpc-4.jpg",
  "/scroll-fpc/fpc-5.jpg",
  "/scroll-fpc/fpc-6.jpg",
  "/scroll-fpc/fpc-7.jpg",
  "/scroll-fpc/fpc-8.jpg",
  "/scroll-fpc/fpc-9.jpg",
  "/scroll-fpc/fpc-10.jpg"
];

const heatPumpImages = [
  "/scroll-heat/h-1.jpg",
  "/scroll-heat/h-2.jpg",
  "/scroll-heat/h-3.jpg",
  "/scroll-heat/h-4.jpg",
  "/scroll-heat/h-5.jpg",
  "/scroll-heat/h-6.jpg",
  "/scroll-heat/h-7.jpeg",
  "/scroll-heat/h-8.jpg"
];

function ImageGallerySection({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  if (!images || images.length === 0) return null;
  return (
    <>
      {/* Installation Gallery Section */}
      <div className="mt-20 pt-12 border-t border-gray-100">
        <div className="text-center mb-12">
          <h2 className="text-black font-bold text-3xl md:text-4xl mb-4 uppercase tracking-tight">Our Installations</h2>
          <div className="w-24 h-1.5 bg-[#003300] mx-auto rounded-full" />
        </div>
        
        <div className="relative group pause-hover overflow-hidden">
          <div className="flex animate-scroll-gallery whitespace-nowrap w-max gap-6 py-8">
            {[...images, ...images].map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedImage(img)}
                className="inline-block w-[300px] md:w-[450px] h-[220px] md:h-[320px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] cursor-pointer"
              >
                <img 
                  src={img} 
                  alt={`Installation ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-[110]"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <div 
            className="relative max-w-7xl w-full h-full flex items-center justify-center p-4 md:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedImage} 
              alt="Installation Full View" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300" 
            />
          </div>
        </div>
      )}
    </>
  );
}

const productData: Record<string, ProductCategory> = {
  "solar-evacuated-tube-collector": {
    title: "Solar Evacuated Tube Collector",
    image: "/images/ws-final/ws-aux-final.png",
    description: "Advanced ETC technology for efficient water heating. Economical model most preferred by builders and developers. This technology captures the heat energy from the sun and uses it for heating water / liquid.",
    models: [
      {
        name: "Western Solar AUX",
        slug: "western-solar-aux",
        image: "/images/ws-final/ws-aux-final.png",
        description: "Western Solar AUX is an economical model most preferred by builders and developers. It provides efficient solar water heating at an affordable price point, making it ideal for residential complexes and commercial buildings.",
        features: [
          "Economical and cost-effective",
          "Preferred by builders and developers",
          "High efficiency evacuated tube technology",
          "Low maintenance requirements",
          "Suitable for residential and commercial use",
          "ISI/ISO certified product",
        ],
        benefits: [
          "Saves up to 80% on electricity bills for water heating",
          "Eco-friendly - reduces carbon footprint",
          "Long lasting - 15+ years product life",
          "Government subsidy eligible",
          "Works in all weather conditions",
          "Quick return on investment",
        ],
        availableLiters: ["100 LPD", "150 LPD", "200 LPD", "250 LPD", "300 LPD", "500 LPD", "1000 LPD"],
        pdfUrl: "/brouser/WS ETC Aux Model Broachers.pdf",
      },
      {
        name: "Western Solar Ultra Tuff - PRO",
        slug: "western-solar-ultra",
        image: "/images/ws-final/tuffpro-final.png",
        description: "Western Solar Ultra Tuf Pro is a premium model with enhanced durability and performance. Built with high-quality materials for long-lasting operation even in harsh weather conditions.",
        features: [
          "Premium build quality",
          "Enhanced durability (Tuf Pro)",
          "Superior heat retention",
          "Weather resistant design",
          "Extended warranty coverage",
          "ISI/ISO certified product",
        ],
        benefits: [
          "Premium grade materials for longer life",
          "Better heat retention even in cold weather",
          "Suitable for hard water conditions",
          "Heavy duty frame construction",
          "Best-in-class after sales support",
          "Government subsidy eligible",
        ],
        availableLiters: ["100 LPD", "150 LPD", "200 LPD", "250 LPD", "300 LPD", "500 LPD", "1000 LPD"],
        pdfUrl: "/brouser/WS UltraTuff PRO Broachers.pdf",
      },
    ],
  },
  "solar-flat-plate-collector": {
    title: "Solar Flat Plate Collector",
    image: "/sol/sol-spring.png",
    description: "Solarizer solar water heaters from Emmvee Solar Systems represents one of India's most trusted and technologically advanced solar water heating solutions.",
    models: [
      {
        name: "Solarizer Value",
        slug: "solarizer-value",
        image: "/sol/sol-final-1.png",
        description: "Solarizer Value is a non-pressurized flat plate solar water heater that combines quality and affordability, offering an economical and long-lasting solution for your hot water needs. Designed for reliable daily performance and efficient energy savings, it is the smart choice for homes seeking comfort without high running costs.",
        features: [
          "Hot water bathing at an affordable cost",
          "Quality tank and collector",
          "Trusted brand",
          "Durable Outer Cladding",
          "In-Built ISI Mark Electrical Back-up"
        ],
        benefits: [
          "Saves up to 80% on electricity bills for water heating",
          "Eco-friendly - reduces carbon footprint",
          "Long lasting - 15+ years product life",
          "Quick return on investment",
        ],
        availableLiters: ["100LPD", "200LPD", "300LPD", "500LPD"],
        pdfUrl: "/brouser/1. Solarizer Value Broachers.pdf",
      },
      {
        name: "Solarizer Spring",
        slug: "solarizer-spring",
        image: "/sol/sol-spring.png",
        description: "Solarizer Spring is a pressurized flat plate solar water heating system designed to deliver high-pressure hot water, perfectly suited for modern bathroom fittings, delivering the joy of high-pressure hot water bathing every day.",
        features: [
          "Optimum pressure for modern bathing systems",
          "Excellent Heating Performance",
          "Premium Quality Design",
          "Hygienic, Safe & Reliable",
          "Durable Outer Cladding",
          "In-Built ISI Mark Electrical Back-up"
        ],
        availableLiters: ["100LPD", "200LPD", "300LPD", "500LPD"],
        pdfUrl: "/brouser/solarizer-spring.pdf",
      },
      {
        name: "Solarizer Ultra",
        slug: "solarizer-ultra",
        image: "/sol/sol-final-3.png",
        description: "Solarizer Ultra is the perfect solar water heating solution for extremely hard water conditions. Built with advanced technology, it delivers reliable hot water even in the toughest water conditions.",
        features: [
          "Zero blockages",
          "Corrosion-free system",
          "Hygienic and safe",
          "Most efficient heating performance",
          "Durable Outer Cladding",
          "In-Built ISI Mark Electrical backup option",
          "Total peace of mind"
        ],
        availableLiters: ["100 LPD", "200 LPD", "300 LPD", "500 LPD"],
        pdfUrl: "/brouser/3. Solarizer Ultra Broachers.pdf",
      },
    ],
  },
  "solar-heat-pump-water-heater": {
    title: "Solarizer Heat Pump Series",
    image: "/images/Hybrid Solar with Heat Pump.png",
    description: "Solarizer Heat Pump is the perfect solution for modern homes and buildings with jet showers, rain showers, Jacuzzis, and other premium bathing systems. Designed to deliver bulk hot water at the desired temperature, it ensures comfort, convenience, and refreshing showers every day.",
    models: [
      {
        name: "Hybrid Heat Pump System",
        slug: "hybrid-heat-pump",
        image: "/images/hp-1.jpg",
        description: "Combined solar and heat pump technology provides hot water even during cloudy days and nighttime.",
        features: ["Hybrid solar + heat pump", "Works in all weather", "Energy efficient", "Reliable hot water supply"],
        pdfUrl: "/brouser/4. Solarizer Heat Pump Broachers.pdf",
      },
    ],
  },
};

function WesternSolarAuxDetail({ model, category }: { model: ProductModel; category: ProductCategory }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const targetRelatedModels = category.models.filter(m => m.slug !== model.slug);

  const capacityData = [
    { cap: "100LPD", usage: "1 - 2 Members" },
    { cap: "150LPD", usage: "2 - 3 Members" },
    { cap: "200LPD", usage: "3 - 5 Members" },
    { cap: "250LPD", usage: "5 - 8 Members" },
    { cap: "300LPD", usage: "8 - 10 Members" },
    { cap: "500LPD", usage: "10 - 15 Members" },
  ];

  return (
    <div className="bg-white py-12" style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <div className="readable-container px-4">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight uppercase" style={{ color: "#2b5a91" }}>WESTERN SOLAR™ AUX MODEL</h1>
          <p className="italic text-black text-xl md:text-2xl">Smart Design. Reliable Performance. Great Value.</p>
        </div>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full flex items-center justify-center">
            <img 
              src={model.image} 
              alt={model.name} 
              className="max-w-full max-h-full transition-transform hover:scale-110 duration-500" 
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <p className="leading-relaxed text-justify">
              The Western Solar - AUX Model is an advanced, eco-friendly ETC Solar Water Heater with an integrated Auxiliary Tank, designed for maximum efficiency, reduce carbon footprints, long-lasting at an economical cost. Built with the latest upgrades in ETC technology, it ensures reliable and consistent hot water for everyday use.
            </p>
            <p className="leading-relaxed text-justify">
              This model is a non-pressurized (gravity-fed) system ideal for overhead tank setups. It features a 304L grade stainless steel inner tank with non-welding technology for durability. The built-in <strong>auxiliary tank</strong> eliminates long air-vent pipes, handles overhead tank pressure efficiently, and enhances system life, while delivering a clean, aesthetic installation. A perfect blend of performance, durability, and value.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <h2 className="font-bold text-3xl mb-2" style={{ color: "#2b5a91" }}>Key Benefits of Western Solar – AUX Model</h2>
          <p className="italic text-black text-xl mb-12">Engineered for Performance. Built for Reliability.</p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">1.</span>
              <div>
                <h3 className="font-bold text-lg inline">Advanced Build Technology</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Engineered with non-welded circular joints and precision push-insert connections, delivering superior durability and guaranteed leak-proof reliability.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">2.</span>
              <div>
                <h3 className="font-bold text-lg inline">Premium Inner Tank</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Built with high-grade 304L stainless steel, optimized for low-chloride water (TDS ≤ 200 ppm) for superior longevity and performance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">3.</span>
              <div>
                <h3 className="font-bold text-lg inline">Auxiliary Tank Advantage</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Eliminates long air-vent pipes, handles overhead tank pressure, and reduces hot & cold water mixing for better temperature retention.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">4.</span>
              <div>
                <h3 className="font-bold text-lg inline">High-Efficiency Tube Collectors</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Our three-layered evacuated glass tubes are designed with international standards and made of high borosilicate twin glass ensuring optimum solar energy absorption for better efficiency.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">5.</span>
              <div>
                <h3 className="font-bold text-lg inline">Superior Insulation</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  High-density (Polyurethane foam) <strong>PUF insulation</strong> minimizes heat loss and retains hot water for longer duration.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">6.</span>
              <div>
                <h3 className="font-bold text-lg inline">Durable Outer Cladding:</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Outer cladding comes with two options GI with Polyester Grade Powder Coated, powder coated or 202 Grade stainless steel for durability and aesthetic look.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">7.</span>
              <div>
                <h3 className="font-bold text-lg inline">ISI Mark</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  This systems comes with ISI-marked <strong>optional thermostat- electrical backup</strong> for cloudy and rainy days.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">8.</span>
              <div>
                <h3 className="font-bold text-lg inline">Service Support:</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Our dedicated in-house service team ensures smooth, hassle-free performance with dependable after-sales support.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-lg min-w-[24px]">9.</span>
              <div>
                <h3 className="font-bold text-lg inline">Savings:</h3>
                <p className="leading-relaxed mt-1 text-justify">
                  Reduce up to 80% on electricity bills by replacing electric geysers, while benefiting from low maintenance, complete peace of mind, with a typically payback period of approx. 2–3 years.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Capacity and CTAs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <div>
            <h3 className="font-bold text-xl mb-6">Available in Capacity:</h3>
            <div className="overflow-hidden border border-black rounded-sm">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-black">
                    <th className="py-2 px-4 text-left border-r border-black font-bold">Capacity</th>
                    <th className="py-2 px-4 text-left font-bold">Approx Members usage*</th>
                  </tr>
                </thead>
                <tbody>
                  {capacityData.map((row, idx) => (
                    <tr key={idx} className={idx !== capacityData.length - 1 ? "border-b border-black" : ""}>
                      <td className="py-2 px-4 border-r border-black">{idx + 1}. {row.cap}</td>
                      <td className="py-2 px-4">{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center space-y-12 h-full py-4">
            <div className="text-center">
              <p className="font-bold text-[#2d5a27] text-lg mb-3">Download Product Pdf</p>
              <a
                href={model.pdfUrl}
                download
                className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-3 px-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px] text-sm uppercase tracking-wider"
              >
                WESTERN SOLAR-AUX
              </a>
            </div>
            <div className="text-center">
              <p className="font-bold text-[#2d5a27] text-lg mb-3">Send Enquiry</p>
              <button
                onClick={() => setShowEnquiry(!showEnquiry)}
                className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-3 px-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px] text-sm uppercase tracking-wider"
              >
                ENQUIRY
              </button>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-20">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-12 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-2xl md:text-3xl mb-10 text-center">Related Products</h2>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth px-4">
            {targetRelatedModels.map((related) => (
              <Link
                key={related.slug}
                to={`/products/solar-evacuated-tube-collector/${related.slug}`}
                className="min-w-[280px] md:min-w-[400px] flex-1 snap-center group block bg-white rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center"
              >
                <img 
                  src={related.image} 
                  alt={related.name} 
                  className="w-full max-w-full h-72 mb-8 transition-transform group-hover:scale-110 duration-700" 
                  style={{ objectFit: "contain", background: "transparent", display: "block", margin: "auto" }}
                />
                <h3 className="font-bold text-2xl md:text-3xl mb-6 text-black group-hover:text-[#0066CC] transition-colors">{related.name}</h3>
                <span className="inline-flex items-center justify-center font-bold text-base px-10 py-4 rounded-full bg-[#003300] text-white group-hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95 uppercase tracking-wide">
                  VIEW DETAIL
                </span>
              </Link>
            ))}
          </div>
          <ImageGallerySection images={installationImages} />
        </div>
      </div>
    </div>
  );
}

function WesternSolarUltraDetail({ model, category }: { model: ProductModel; category: ProductCategory }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const targetRelatedModels = category.models.filter(m => m.slug !== model.slug);

  const capacityData = [
    { cap: "100LPD", usage: "1 - 2 Members" },
    { cap: "150LPD", usage: "2 - 3 Members" },
    { cap: "200LPD", usage: "3 - 5 Members" },
    { cap: "250LPD", usage: "5 - 8 Members" },
    { cap: "300LPD", usage: "8 - 10 Members" },
    { cap: "500LPD", usage: "10 - 15 Members" },
  ];

  return (
    <div className="bg-white py-12" style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <div className="readable-container px-4">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight uppercase" style={{ color: "#2b5a91" }}>WESTERN SOLAR™– ULTRA TUFF - PRO MODEL</h1>
          <p className="italic font-medium">Engineered for Extreme Water Conditions. Built for Lifetime Performance</p>
        </div>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full flex items-center justify-center">
            <img 
              src={model.image} 
              alt={model.name} 
              className="max-w-full max-h-full transition-transform hover:scale-110 duration-500" 
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="font-bold text-3xl mb-2 text-black">A New Standard in Solar Water Heating</h2>
            <p className="leading-relaxed text-justify">
              Western Solar – ULTRA TUFF – PRO model is a premium solar water heating solution, designed for exceptional performance and hygiene in hard-water conditions.
            </p>
            <p className="leading-relaxed text-justify">
              It is a precision-engineered system designed for discerning homeowners, premium residences, and high-value projects where performance, hygiene, and longevity are non-negotiable.
            </p>
            <p className="leading-relaxed text-justify">
              Crafted to excel in hard-water conditions, this advanced system integrates Diamond Glass Enamel technology with a Built-in Sacrificial Anode, delivering unmatched protection against corrosion, bacteria, scaling, and leaks.
            </p>
            <p className="leading-relaxed text-justify">
              This results in providing consistently clean, safe, hygienic, and reliable hot water—every single day.
            </p>
            <p className="leading-relaxed text-justify">
              Built for long-term durability and dependable daily use, this system adheres to Bureau of Indian Standards (BIS), ensuring reliable performance, safety, efficiency, and cost-effectiveness.
            </p>
            <p className="leading-relaxed font-bold text-justify text-lg pt-2" style={{ color: "#2b5a91" }}>
              Upgrade your lifestyle with Western Solar UltraTuff PRO—where performance meets purity.
            </p>
          </div>
        </div>

        {/* Core Technology Section */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-black"></div>
            </div>
            <h2 className="text-black font-bold text-3xl uppercase">CORE TECHNOLOGY EXPLAINED</h2>
          </div>

          <div className="space-y-12 pl-9">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-4 h-4 rounded-full border border-black flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                </div>
                <h3 className="font-bold text-2xl text-black">Diamond Glass Enamel Coated Inner Tank.</h3>
              </div>
              <p className="leading-relaxed mb-6 text-justify">
                Glass lining is an internationally proven technology used in solar water heating systems to protect the inner tank from corrosion. especially in hard water conditions where high chloride content can damage even stainless-steel tanks over time.
              </p>
              <p className="leading-relaxed text-justify">
                In this process, powdered glass is fused onto the inner surface of the metal tank at high temperatures (850°C–870°C), creating a smooth, durable, and non-porous coating. This permanent glass lining prevents corrosion, scaling, and bacterial growth, significantly improving the tank’s durability, hygiene, and overall performance.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-4 h-4 rounded-full border border-black flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                </div>
                <h3 className="font-bold text-2xl text-black">Built-in Sacrificial Anode (USP)</h3>
              </div>
              <p className="leading-relaxed text-justify">
                The system equipped with a <strong>magnesium/aluminum sacrificial anode rod</strong>, that attracts corrosion to itself, protecting the tank from electrochemical corrosion. This acts as a secondary protection layer beyond glass lining, significantly extending tank life especially in hard water regions.
              </p>
            </div>

            <div className="flex items-start gap-2">
              <div className="w-4 h-4 rounded-full border border-black flex items-center justify-center mt-1.5 shrink-0">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              </div>
              <p className="leading-relaxed text-justify font-bold">
                This dual protection with Glass Lining + Sacrificial Anode makes the inner tank far superior to conventional ETC solar water heaters.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24 pt-12 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-12">
             <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-black"></div>
            </div>
            <h2 className="font-bold text-3xl uppercase" style={{ color: "#2b5a91" }}>KEY BENEFITS OF WESTERN SOLAR – ULTRA TUFF PRO MODEL</h2>
          </div>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">1.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Dual Protection Technology</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  The dual protection with Glass Enamel + Sacrificial Anode ensures maximum resistance to corrosion making the system suitable for all kinds of water.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">2.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">High-Efficiency Tube Collectors</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  Our three-layered evacuated glass tubes are designed with international standards and made of high borosilicate twin glass ensuring optimum solar energy absorption for better efficiency.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">3.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Superior Insulation</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  High-density PUF (Polyurethane foam) insulation minimizes heat loss and retains hot water for longer duration.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">4.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Hygienic, Safe & Reliable</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  Western Solar`s diamond glass enameled tank prevents rust and bacterial build-up, ensuring clean and safe hot water every day, providing complete peace of mind.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">5.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Durable Outer Cladding:</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  The outer body features high-grade outer cladding with two options—GI with polyester-grade powder coating and 202-grade stainless steel—offering durability, premium finish, and aesthetic appeal.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">6.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">ISI mark with Electrical Backup Optional</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  The optional thermostat-based electrical backup ensures uninterrupted hot water supply during cloudy and rainy days.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">7.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Reliable Service Support</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  Our dedicated in-house service team provides dependable after-sales support for smooth and hassle-free performance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">8.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Maximum Savings</h3>
                <p className="leading-relaxed mt-2 text-justify">
                  Save up to 80% on electricity bills by replacing electric geysers, with low maintenance and a typical payback period of just 2–3 years.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-xl min-w-[24px] text-black">9.</span>
              <div>
                <h3 className="font-bold text-xl inline text-black">Available in Capacity:</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Capacity and CTAs Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="overflow-hidden border border-black rounded-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-black">
                  <th className="py-2 px-4 text-left border-r border-black font-bold">Capacity</th>
                  <th className="py-2 px-4 text-left font-bold">Approx Members usage*</th>
                </tr>
              </thead>
              <tbody>
                {capacityData.map((row, idx) => (
                  <tr key={idx} className={idx !== capacityData.length - 1 ? "border-b border-black" : ""}>
                    <td className="py-2 px-4 border-r border-black">{idx + 1}. {row.cap}</td>
                    <td className="py-2 px-4">{row.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-center space-y-12 h-full py-4">
            <div className="text-center">
              <p className="font-bold text-[#2d5a27] text-lg mb-3">Download Product Pdf</p>
              <a
                href={model.pdfUrl}
                download
                className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-3.5 px-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[260px] text-sm uppercase tracking-wider"
              >
                ULTRA TUFF - PRO
              </a>
            </div>
            <div className="text-center">
              <p className="font-bold text-[#2d5a27] text-lg mb-3">Send Enquiry</p>
              <button
                onClick={() => setShowEnquiry(!showEnquiry)}
                className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-3.5 px-8 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[260px] text-sm uppercase tracking-wider"
              >
                ENQUIRY
              </button>
            </div>
          </div>
        </div>

        <div className="mb-24 py-12 border-t border-gray-100 flex justify-center">
          <img 
            src="/images/brand-logo/west.jpeg" 
            alt="Western Solar Ultra Cut-Section Diagram" 
            className="w-full max-w-5xl h-auto transition-transform hover:scale-[1.02] duration-500" 
            style={{ mixBlendMode: "multiply" }}
          />
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-20">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-12 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-2xl md:text-3xl mb-10 text-center">Related Products</h2>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth px-4">
            {targetRelatedModels.map((related) => (
              <Link
                key={related.slug}
                to={`/products/solar-evacuated-tube-collector/${related.slug}`}
                className="min-w-[280px] md:min-w-[400px] flex-1 snap-center group block bg-white rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center"
              >
                <div className="relative overflow-hidden mb-8 h-64 flex items-center justify-center rounded-2xl">
                  <img src={related.image} alt={related.name} className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="font-bold text-2xl md:text-3xl mb-6 text-black group-hover:text-[#0066CC] transition-colors">{related.name}</h3>
                <span className="inline-flex items-center justify-center font-bold text-base px-10 py-4 rounded-full bg-[#003300] text-white group-hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95 uppercase tracking-wide">
                  VIEW DETAIL
                </span>
              </Link>
            ))}
          </div>
          <ImageGallerySection images={ultraInstallationImages} />
        </div>
      </div>
    </div>
  );
}

function ModelSubPage({ model, category, relatedModels }: { model: ProductModel; category: ProductCategory; relatedModels: ProductModel[] }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img src="/images/hero-slide1.jpg" alt={model.name} className="w-full h-auto block" />
      </section>

      {/* Content */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4">
          {/* Back button */}
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-6 hover:underline" style={{ color: "#003300" }}>
            <ArrowLeft size={16} /> Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex justify-center mb-16">
                <img 
                  src={model.image} 
                  alt={model.name} 
                  className="max-w-2xl w-full h-auto object-contain transition-transform hover:scale-105 duration-500" 
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>

              <h2 className="font-bold text-3xl mb-6" style={{ color: "#2b5a91" }}>{model.name}</h2>
              <p className="text-xl leading-relaxed mb-10" style={{ color: "#000", textAlign: "justify" }}>{model.description}</p>

              {/* ISO Mark */}
              <div className="flex items-center gap-2 mb-6 p-3 rounded border border-gray-200" style={{ backgroundColor: "#f9f9f9" }}>
                <Award size={24} style={{ color: "#003300" }} />
                <span className="font-bold text-sm" style={{ color: "#003300" }}>ISI / ISO Certified Product</span>
              </div>

              {/* Features */}
              <h3 className="font-bold text-lg mb-3" style={{ color: "#000" }}>Key Features:</h3>
              <ul className="space-y-2 mb-6">
                {model.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-base" style={{ color: "#000" }}>
                    <CheckCircle size={16} style={{ color: "#4CAF50" }} /> {f}
                  </li>
                ))}
              </ul>

              {/* Benefits */}
              {model.benefits && (
                <>
                  <h3 className="font-bold text-lg mb-3" style={{ color: "#000" }}>Benefits of Western Solar:</h3>
                  <ul className="space-y-2 mb-6">
                    {model.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-base" style={{ color: "#000" }}>
                        <CheckCircle size={16} style={{ color: "#FFD700" }} /> {b}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Available Liters */}
              {model.availableLiters && (
                <>
                  <h3 className="font-bold text-lg mb-3" style={{ color: "#000" }}>Available in Liters:</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {model.availableLiters.map((l) => (
                      <span key={l} className="px-4 py-2 rounded-full text-sm font-medium border" style={{ borderColor: "#003300", color: "#000" }}>
                        {l}
                      </span>
                    ))}
                  </div>
                </>
              )}

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={() => setShowEnquiry(!showEnquiry)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm"
                  style={{ backgroundColor: "#003300", color: "#FFD700" }}
                >
                  <MessageCircle size={16} /> Enquiry
                </button>
                {model.pdfUrl && (
                  <a
                    href={model.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm border-2"
                    style={{ borderColor: "#FFD700", color: "#003300" }}
                  >
                    <Download size={16} /> Download PDF
                  </a>
                )}
              </div>

              {/* Enquiry Form */}
              {showEnquiry && (
                <form className="p-6 rounded-lg border space-y-3" style={{ borderColor: "#003300", backgroundColor: "#fafafa" }} onSubmit={handleEnquiry}>
                  <h3 className="font-bold text-lg mb-2" style={{ color: "#000" }}>Product Enquiry</h3>
                  <input type="text" placeholder="Enter full name" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                  <input type="tel" placeholder="Phone Number" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                  <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  {form.email.length > 0 && getEmailError(form.email) && (
                    <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                  )}
                  <textarea placeholder="Message" rows={3} className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                  <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-2.5 rounded font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300", color: "#FFD700" }}>SUBMIT ENQUIRY</button>
                </form>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2" style={{ color: "#000", borderColor: "#FFD700" }}>
                Related Products
              </h3>
              <div className="space-y-4">
                {relatedModels.map((related) => (
                  <Link
                    key={related.slug}
                    to={`/products/${Object.keys(productData).find(k => productData[k].models.some(m => m.slug === related.slug))}/${related.slug}`}
                    className="block p-4 rounded-3xl border border-gray-100 hover:border-[#2b5a91] hover:shadow-lg transition-all text-center bg-white"
                  >
                    <div className="h-40 flex items-center justify-center mb-4">
                      <img 
                        src={related.image} 
                        alt={related.name} 
                        className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105" 
                        style={{ mixBlendMode: "multiply" }}
                      />
                    </div>
                    <p className="font-bold text-sm" style={{ color: "#000" }}>{related.name}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SolarizerSpringDetail({ model, category }: { model: ProductModel; category: ProductCategory }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const targetRelatedModels = category.models.filter(m => m.slug === 'solarizer-value' || m.slug === 'solarizer-ultra');

  return (
    <div className="bg-white py-12" style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <div className="readable-container px-4">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight uppercase" style={{ color: "#2b5a91" }}>SOLARIZER SPRING MODEL</h1>
          <p className="italic text-black text-xl md:text-2xl">Enjoy a new level of bathing</p>
        </div>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full flex items-center justify-center">
            <img 
              src={model.image} 
              alt={model.name} 
              className="max-w-full max-h-full transition-transform hover:scale-110 duration-500" 
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <p className="leading-relaxed text-justify">
              Solarizer Spring is a pressurized flat plate solar water heating system designed to deliver high-pressure hot water, perfectly suited for modern bathroom fittings, delivering the joy of high-pressure hot water bathing every day.
            </p>
            <p className="leading-relaxed text-justify">
              Engineered for comfort, convenience, and hygiene, its advanced technology helps prevent rust formation and bacterial growth, ensuring safe and clean hot water for your family.
            </p>
            <p className="leading-relaxed font-bold text-justify">
              Upgrade your lifestyle with Solarizer Spring—where performance meets purity. It is designed for both pressurized and non-pressurized systems.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <h2 className="font-bold text-3xl md:text-4xl mb-12" style={{ color: "#2b5a91" }}>Benefits of Solarizer Spring</h2>
          <div className="space-y-12">
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">1. Optimum pressure for modern bathing systems</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                Designed for advanced bathroom fittings, Solarizer Spring delivers consistent high-pressure hot water through its premium glass enameled tank and pressurized valve system.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">2. Excellent Heating Performance</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The full-plate absorber with highly selective German coating and sputtering technology ensures faster heating, maximum solar absorption, and minimal heat loss. Advanced solar glass enhances performance even during cloudy weather, while laser welding improves durability and heat transfer.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">3. Premium Quality Design</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The translucent solar glass not only boosts efficiency but also adds a sleek, modern look that complements contemporary homes.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">4. Hygienic, Safe & Reliable</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                EMMVEE's glass enameled tank prevents rust and bacterial build-up, ensuring clean and safe hot water every day, while professional installation, reliable after-sales support, and a 1-year performance warranty provide complete peace of mind.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">5. Durable Outer Cladding</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The outer wall is coated with high-grade absorption material, providing excellent durability with an elegant and premium finish.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">6. In-Built ISI Mark Electrical Back-up</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                In-built ISI mark thermostat electrical back-up as an option for cloudy and rainy days
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
              <div>
                <h3 className="font-bold text-xl md:text-2xl mb-4 text-[#2d5a27]">7. Available capacities</h3>
                <p className="text-lg md:text-xl text-black leading-relaxed mb-6">
                  Solarizer Spring is available in both Pressurized and Non-Pressurized models and multiple sizes to suit different household and commercial needs:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {["100 LPD", "200 LPD", "300 LPD", "500 LPD"].map((item, idx) => (
                    <div key={item} className="flex items-center gap-3 text-lg md:text-xl text-black font-medium">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold">{idx + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center justify-center space-y-10">
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Download Product PDF</p>
                  <a
                    href={model.pdfUrl}
                    download
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-10 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    SOLARIZER SPRING
                  </a>
                </div>
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Send Enquiry</p>
                  <button
                    onClick={() => setShowEnquiry(!showEnquiry)}
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-14 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    ENQUIRY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Glass Enamel Tank Section */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-12 border-t border-gray-100">
          <div>
            <h2 className="text-[#E67E22] font-bold text-3xl mb-6">What is a Glass Enamel Tank?</h2>
            <p className="text-lg text-black leading-relaxed mb-8 text-justify">
              EMMVEE is a pioneer in manufacturing glass enamel coated tanks for solar water heating systems in India, with capacities ranging from 100 to 3000 liters. Our state-of-the-art, fully automated production facility uses advanced German equipment to ensure superior quality, durability, and performance.
            </p>
            <h3 className="text-[#2d5a27] font-bold text-2xl mb-6">Benefits of Glass Enamel Tanks</h3>
            <ul className="space-y-4">
              {[
                "Ensures hygienic and safe water storage",
                "Highly resistant to corrosion caused by water",
                "Superior abrasion resistance for enhanced strength",
                "Excellent chemical resistance, ensuring safer water quality"
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-lg text-black">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-black shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-center py-8">
              <img 
                src="/images/brand-logo/solarizer-img.jpg" 
                alt="Glass Enamel Tank Diagram" 
                className="w-full max-w-xl h-auto object-contain transition-transform hover:scale-[1.02] duration-500" 
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
            <p className="text-base font-bold text-black mt-4 text-center">Cross-section of Glass Enamel Tank</p>
          </div>
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-20">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-12 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-2xl md:text-3xl mb-10 text-center">Related Products</h2>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth px-4">
            {targetRelatedModels.map((related) => (
              <Link
                key={related.slug}
                to={`/products/solar-flat-plate-collector/${related.slug}`}
                className="min-w-[280px] md:min-w-[400px] flex-1 snap-center group block bg-white rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center"
              >
                <div className="relative overflow-hidden mb-8 h-72 flex items-center justify-center bg-transparent">
                  <img 
                    src={related.image} 
                    alt={related.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-115 transition-transform duration-700 scale-[1.1]" 
                    style={{ background: "transparent" }}
                  />
                </div>
                <h3 className="font-bold text-2xl md:text-3xl mb-6 text-black group-hover:text-[#0066CC] transition-colors">{related.name}</h3>
                <span className="inline-flex items-center justify-center font-bold text-base px-10 py-4 rounded-full bg-[#003300] text-white group-hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95 uppercase tracking-wide">
                  VIEW DETAIL
                </span>
              </Link>
            ))}
          </div>
          <ImageGallerySection images={fpcImages} />
        </div>
      </div>
    </div>
  );
}

function SolarizerUltraDetail({ model, category }: { model: ProductModel; category: ProductCategory }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const targetRelatedModels = category.models.filter(m => m.slug === 'solarizer-value' || m.slug === 'solarizer-spring');

  return (
    <div className="bg-white py-12" style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <div className="readable-container px-4">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight uppercase" style={{ color: "#2b5a91" }}>SOLARIZER ULTRA MODEL</h1>
          <p className="italic text-black text-xl md:text-2xl">Extreme performance under hard water</p>
        </div>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full flex items-center justify-center">
            <img 
              src={model.image} 
              alt={model.name} 
              className="max-w-full max-h-full transition-transform hover:scale-110 duration-500" 
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <p className="leading-relaxed text-justify">
              Solarizer Ultra is the perfect solar water heating solution for extremely hard water conditions. Built with advanced technology, it delivers reliable hot water even in the toughest water conditions.
            </p>
            <p className="leading-relaxed text-justify">
              Designed to prevent corrosion, leaks, and blockages, it ensures long-lasting performance, durability, and complete peace of mind.
            </p>
            <p className="leading-relaxed font-bold text-justify">
              Upgrade your lifestyle with Solarizer Ultra—designed to deliver powerful, hassle-free hot water even under extreme hard water conditions. Available in both pressurized and non-pressurized systems for a reliable and superior bathing experience.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <h2 className="font-bold text-3xl md:text-4xl mb-12" style={{ color: "#2b5a91" }}>Benefits of Solarizer Ultra</h2>
          <div className="space-y-12">
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">1. Zero blockages</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                Its advanced heat exchanger system transfers heat through specially formulated emmveeol fluid keeping copper tubes free from sediment build-up and preventing blockages.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">2. Corrosion-free system:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The unique high resistance <span className="font-bold">glass-enamelled tank</span> prevents corrosion from hard water ensuring the system stays free from leaks.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">3. Hygienic and safe:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The <span className="font-bold">glass enamelled tank</span> prevents the build-up of rust and bacteria, keeping your hot water clean and hygienic.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">4. Most efficient heating performance:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The full-plate absorber with highly selective German coating and advanced solar glass ensures faster water heating, better cloudy-weather performance, and superior durability with laser welding technology.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">5. Durable Outer Cladding:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The outer wall is coated with high-grade absorption material, providing excellent durability along with an attractive and premium finish
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">6. In-Built ISI Mark Electrical backup option</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The system comes with ISI certification for quality assurance and offers an optional thermostat-based electrical backup for an uninterrupted hot water supply during cloudy and rainy days.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">7. Total peace of mind:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                With a 1-year warranty, on-site assessment, professional installation, and reliable after-sales service from authorized dealers, Solarizer Ultra gives you complete confidence and comfort.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
              <div>
                <h3 className="font-bold text-xl md:text-2xl mb-4 text-[#2d5a27]">8. Available in Liters:</h3>
                <p className="text-lg md:text-xl text-black leading-relaxed mb-6">
                  Solarizer Ultra is available in both Pressurized and Non-Pressurized models and multiple sizes to suit different household and commercial needs:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {["100 LPD", "200 LPD", "300 LPD", "500 LPD"].map((item, idx) => (
                    <div key={item} className="flex items-center gap-3 text-lg md:text-xl text-black font-medium">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold">{idx + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center justify-center space-y-10">
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Download Product PDF</p>
                  <a
                    href={model.pdfUrl}
                    download
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-10 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    SOLARIZER ULTRA
                  </a>
                </div>
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Send Enquiry</p>
                  <button
                    onClick={() => setShowEnquiry(!showEnquiry)}
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-14 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    ENQUIRY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Glass Enamel Tank Section */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-12 border-t border-gray-100">
          <div>
            <h2 className="text-[#E67E22] font-bold text-3xl mb-6">What is a Glass Enamel Tank?</h2>
            <p className="text-lg text-black leading-relaxed mb-8 text-justify">
              EMMVEE is a pioneer in manufacturing glass enamel coated tanks for solar water heating systems in India, with capacities ranging from 100 to 3000 liters. Our state-of-the-art, fully automated production facility uses advanced German equipment to ensure superior quality, durability, and performance.
            </p>
            <h3 className="text-[#2d5a27] font-bold text-2xl mb-6">Benefits of Glass Enamel Tanks</h3>
            <ul className="space-y-4">
              {[
                "Ensures hygienic and safe water storage",
                "Highly resistant to corrosion caused by water",
                "Superior abrasion resistance for enhanced mechanical strength",
                "Excellent chemical impact resistance, ensuring safer water quality"
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-lg text-black">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-black shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full flex justify-center py-8">
              <img 
                src="/images/brand-logo/solarizer-img.jpg" 
                alt="Glass Enamel Tank Diagram" 
                className="w-full max-w-xl h-auto object-contain transition-transform hover:scale-[1.02] duration-500" 
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
            <p className="text-base font-bold text-black mt-4 text-center">Cross-section of Glass Enamel Tank</p>
          </div>
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-20">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-12 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-2xl md:text-3xl mb-10 text-center">Related Products</h2>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth px-4">
            {targetRelatedModels.map((related) => (
              <Link
                key={related.slug}
                to={`/products/solar-flat-plate-collector/${related.slug}`}
                className="min-w-[280px] md:min-w-[400px] flex-1 snap-center group block bg-white rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center"
              >
                <div className="relative overflow-hidden mb-8 h-72 flex items-center justify-center bg-white rounded-2xl">
                  <img 
                    src={related.image} 
                    alt={related.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-115 transition-transform duration-700 scale-[1.1]" 
                    style={{ mixBlendMode: "multiply" }}
                  />
                </div>
                <h3 className="font-bold text-2xl md:text-3xl mb-6 text-black group-hover:text-[#0066CC] transition-colors">{related.name}</h3>
                <span className="inline-flex items-center justify-center font-bold text-base px-10 py-4 rounded-full bg-[#003300] text-white group-hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95 uppercase tracking-wide">
                  VIEW DETAIL
                </span>
              </Link>
            ))}
          </div>
          <ImageGallerySection images={fpcImages} />
        </div>
      </div>
    </div>
  );
}

function SolarizerValueDetail({ model, category }: { model: ProductModel; category: ProductCategory }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: model.name, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const targetRelatedModels = category.models.filter(m => m.slug === 'solarizer-spring' || m.slug === 'solarizer-ultra');

  return (
    <div className="bg-white py-12" style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <div className="readable-container px-4">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
          <ArrowLeft size={18} /> Back
        </button>

        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight" style={{ color: "#2b5a91" }}>SOLARIZER VALUE MODEL</h1>
          <p className="italic text-black text-xl md:text-2xl">Save Money every day.</p>
        </div>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full flex items-center justify-center">
            <img 
              src={model.image} 
              alt={model.name} 
              className="max-w-full max-h-full transition-transform hover:scale-110 duration-500" 
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <p className="leading-relaxed text-justify">
              Solarizer Value is a non-pressurized flat plate solar water heater that combines quality and affordability, offering an economical and long-lasting solution for your hot water needs.
            </p>
            <p className="leading-relaxed text-justify">
              Designed for reliable daily performance and efficient energy savings, it is the smart choice for homes seeking comfort without high running costs.
            </p>
            <p className="leading-relaxed font-bold text-justify">
              Make a smarter decision—switch to Solarizer Value.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <h2 className="font-bold text-3xl md:text-4xl mb-12" style={{ color: "#2b5a91" }}>Benefits of Solarizer Value</h2>
          <div className="space-y-12">
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">1. Hot water bathing at an affordable cost:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                Solarizer Value meets your daily hot water needs while helping you save money every day. Its high-quality design and manufacturing ensure low maintenance costs throughout the system's lifetime, making it a cost-effective long-term investment.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">2. Quality tank and collector:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The high-quality stainless-steel tank, built with advanced laser welding technology and PUF insulation, keeps water hotter for longer periods. Its full-plate collector features a highly selective absorption sheet with German technology coating applied through sputtering technology, providing a larger surface area to absorb sunlight while minimizing heat loss through radiation. This ensures faster water heating and better efficiency. High-transmission solar glass enhances performance even during cloudy weather, while its toughened structure reduces the risk of breakage and inconvenience.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">3. Trusted brand:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                As the largest manufacturer of solar water heaters in India with over 25 years of industry leadership, Emmvee Solar Systems is one of India's largest manufacturers of solar water heaters. As a trusted brand, it offers reliability, quality, and dependable support whenever you need it most.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">4. Durable Outer Cladding:</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                The outer wall is coated with high-grade absorption material, providing excellent durability along with an attractive and premium finish
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl mb-4 text-black">5. In-Built ISI Mark Electrical Back-up</h3>
              <p className="text-xl text-black leading-relaxed text-justify">
                In-built ISI mark thermostat electrical back-up as an option for cloudy and rainy days
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
              <div>
                <h3 className="font-bold text-xl md:text-2xl mb-4 text-[#2d5a27]">6. Available in Liters:</h3>
                <p className="text-lg md:text-xl text-black leading-relaxed mb-6">
                  Solarizer Value is available in non-pressurized models and multiple sizes to suit different household and commercial needs:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {["100LPD", "200LPD", "300LPD", "500LPD"].map((item, idx) => (
                    <div key={item} className="flex items-center gap-3 text-lg md:text-xl text-black font-medium">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold">{idx + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center justify-center space-y-10">
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Download Product PDF</p>
                  <a
                    href={model.pdfUrl}
                    download
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-10 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    SOLARIZER VALUE
                  </a>
                </div>
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Send Enquiry</p>
                  <button
                    onClick={() => setShowEnquiry(!showEnquiry)}
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-14 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px]"
                  >
                    ENQUIRY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-20">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        {/* Related Products Section */}
        <div className="mt-12 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-2xl md:text-3xl mb-10 text-center">Related Products</h2>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth px-4">
            {targetRelatedModels.map((related) => (
              <Link
                key={related.slug}
                to={`/products/solar-flat-plate-collector/${related.slug}`}
                className="min-w-[280px] md:min-w-[400px] flex-1 snap-center group block bg-white rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 p-8 text-center"
              >
                <div className="relative overflow-hidden mb-8 h-72 flex items-center justify-center bg-transparent">
                  <img 
                    src={related.image} 
                    alt={related.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-115 transition-transform duration-700 scale-[1.1]" 
                    style={{ background: "transparent" }}
                  />
                </div>
                <h3 className="font-bold text-2xl md:text-3xl mb-6 text-black group-hover:text-[#0066CC] transition-colors">{related.name}</h3>
                <span className="inline-flex items-center justify-center font-bold text-base px-10 py-4 rounded-full bg-[#003300] text-white group-hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95 uppercase tracking-wide">
                  VIEW DETAIL
                </span>
              </Link>
            ))}
          </div>
          <ImageGallerySection images={fpcImages} />
        </div>
      </div>
    </div>
  );
}


function SolarHeatPumpCategoryDetail({ product, slug }: { product: ProductCategory; slug: string }) {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnquiryFormValid(form.name, form.phone, form.email)) return;
    sendToWhatsApp({
      Name: form.name, Phone: form.phone, Email: form.email,
      Product: product.title, Message: form.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", phone: "", email: "", message: "" });
    setShowEnquiry(false);
  };

  const benefitPoints = [
    {
      title: "1. Lower Electrical Energy Consumption",
      content: "The heat pump absorbs heat from the atmosphere to heat water, consuming only about 1/4th of the electricity required by conventional electric water heaters."
    },
    {
      title: "2. High COP Above 3.8",
      content: "With a Coefficient of Performance (COP) of over 3.8, the system delivers superior efficiency, ensuring excellent performance across all seasons."
    },
    {
      title: "3. Magnesium Anode Protection",
      content: "Factory-fitted magnesium anodes protect the tank from corrosion, enhancing durability and extending the life of the storage tank."
    },
    {
      title: "4. Glass Enameled Tank",
      content: "EMMVEE's unique glass enameled tank prevents rust and bacterial build-up, ensuring hygienic, clean, and safe hot water every day."
    },
    {
      title: "5. Reliable and Long-Lasting",
      content: "Backed by over 25 years of expertise, EMMVEE offers trusted performance and efficient integration for homes and buildings."
    },
    {
      title: "6. Quick After-Sales Service",
      content: "Our experienced service team ensures prompt support and quick resolution of any product-related concerns."
    },
    {
      title: "7. Wide Range of Applications",
      content: "Ideal for Individual Villas, Bungalow Houses, Small Establishments, Hotels, Hostels, and Hospitals."
    }
  ];

  const modelsList = [
    "200 Hybrid Spring Solar with HP – AV/PR",
    "300 Hybrid Spring Solar with HP – AV/PR",
    "500 Hybrid Spring Solar with HP – AV/PR",
    "200 Spring Tank with HP – AV/PR",
    "300 Spring Tank with HP – AV/PR",
    "500 Spring Tank with HP – AV/PR",
    "1000 Spring Tank with HP – AV",
    "2000 Spring Tank with HP – AV",
    "3000 Spring Tank with HP – AV"
  ];

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img 
          src="/images/hp-3.jpg" 
          alt="Solarizer Heat Pump Series" 
          className="w-full h-auto block" 
        />
      </section>

      {/* Content */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="readable-container px-4">
          {/* Back button */}
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 font-medium mb-10 hover:underline" style={{ color: "#003300" }}>
            <ArrowLeft size={18} /> Back
          </button>

          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="font-bold text-4xl md:text-5xl mb-4 tracking-tight uppercase" style={{ color: "#2b5a91" }}>SOLARIZER HEAT PUMP SERIES</h1>
            <p className="italic text-black text-xl md:text-2xl">“My Shower Never Felt So Refreshing”</p>
          </div>

        {/* Description Text */}
        <div className="space-y-8 mb-16">
          <p className="leading-relaxed text-justify font-bold">
            Solarizer Heat Pump is the perfect solution for modern homes and buildings with jet showers, rain showers, Jacuzzis, and other premium bathing systems. Designed to deliver bulk hot water at the desired temperature, it ensures comfort, convenience, and refreshing showers every day.
          </p>
          <p className="leading-relaxed text-justify">
            By extracting heat from the atmosphere, Solarizer Heat Pumps provide hot water 24/7 – 365 days even at night and on cloudy days while consuming only 1/4th of the energy used by conventional electric water heaters. Its advanced glass-enameled tank prevents corrosion and bacterial build-up, ensuring hygienic and safe hot water; while magnesium anode protection adds extra durability and longer tank life.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <h2 className="font-bold text-3xl mb-12 uppercase" style={{ color: "#2b5a91" }}>BENEFITS OF SOLARIZER HEAT PUMP</h2>
          <div className="space-y-10">
            {benefitPoints.map((point, idx) => (
              <div key={idx}>
                <h3 className="font-bold text-2xl mb-3 text-black">{point.title}</h3>
                <p className="text-xl text-black leading-relaxed text-justify">{point.content}</p>
              </div>
            ))}

            {/* Point 8: Models Available */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="font-bold text-2xl mb-6 text-black">8. Models Available</h3>
                <ul className="space-y-2 text-xl text-black">
                  {modelsList.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center justify-center space-y-12 h-full py-4">
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Download Product PDF</p>
                  <a
                    href="/brouser/4. Solarizer Heat Pump Broachers.pdf"
                    download
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-10 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px] text-sm uppercase tracking-wider"
                  >
                    SOLARIZER HEAT PUMP
                  </a>
                </div>
                <div className="text-center">
                  <p className="font-bold text-[#2d5a27] text-xl mb-4">Send Enquiry</p>
                  <button
                    onClick={() => setShowEnquiry(!showEnquiry)}
                    className="inline-flex items-center justify-center bg-[#003300] text-white font-bold py-4 px-14 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.4)] hover:shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:bg-green-900 transition-all active:scale-95 min-w-[240px] text-sm uppercase tracking-wider"
                  >
                    ENQUIRY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Models Section */}
        <div className="mb-24 pt-12 border-t border-gray-100">
          <h2 className="text-black font-bold text-3xl text-center mb-16 uppercase">SOLARIZER HEAT PUMP COMES IN TWO MODELS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col items-center">
              <p className="font-bold text-xl mb-6 text-center">Hybrid Solar with Heat Pump</p>
              <div className="h-80 w-full flex items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-8">
                <img 
                  src="/images/hp-1.jpg" 
                  alt="Hybrid Solar with Heat Pump" 
                  className="max-h-full max-w-full object-contain transition-transform hover:scale-110 duration-500 scale-[1.15]" 
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>
            </div>
            <div className="flex flex-col items-center">
              <p className="font-bold text-xl mb-6 text-center">Heat Pump with Spring Storage tank</p>
              <div className="h-80 w-full flex items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-8">
                <img 
                  src="/images/hp-2.jpg" 
                  alt="Heat Pump with Spring Storage tank" 
                  className="max-h-full max-w-full object-contain transition-transform hover:scale-110 duration-500 scale-[1.15]" 
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        {showEnquiry && (
          <div className="mb-24">
            <form className="p-8 md:p-12 rounded-3xl border-2 space-y-6 shadow-2xl bg-white" style={{ borderColor: "#003300" }} onSubmit={handleEnquiry}>
              <h3 className="font-bold text-3xl mb-4 text-[#003300]">Product Enquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  {form.name.length > 0 && getNameError(form.name) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="Enter phone number" required className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.phone} onChange={e => setForm({...form, phone: e.target.value.slice(0, 10)})} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input type="email" placeholder="Enter email address" className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                {form.email.length > 0 && getEmailError(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea placeholder="How can we help you?" rows={4} className="w-full border-2 border-gray-100 rounded-xl px-5 py-4 text-lg focus:border-[#003300] outline-none transition-colors" value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={!isEnquiryFormValid(form.name, form.phone, form.email)} className="w-full py-5 rounded-xl font-bold text-xl text-white shadow-xl transition-all hover:bg-green-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300" }}>SUBMIT ENQUIRY</button>
            </form>
          </div>
        )}

        <ImageGallerySection images={heatPumpImages} />
      </div>
      </section>
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug, modelSlug } = useParams<{ slug: string; modelSlug?: string }>();
  const navigate = useNavigate();
  const product = slug ? productData[slug] : null;

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center" style={{ fontFamily: "Cambria, serif" }}>
        <h1 className="text-2xl font-bold mb-4" style={{ color: "#000" }}>Product Not Found</h1>
        <Link to="/products" className="hover:underline" style={{ color: "#003300" }}>← Back to Products</Link>
      </div>
    );
  }

  if (modelSlug) {
    const model = product.models.find(m => m.slug === modelSlug);
    if (!model) {
      return (
        <div className="container mx-auto px-4 py-20 text-center" style={{ fontFamily: "Cambria, serif" }}>
          <h1 className="text-2xl font-bold mb-4" style={{ color: "#000" }}>Model Not Found</h1>
          <Link to={`/products/${slug}`} className="hover:underline" style={{ color: "#003300" }}>← Back to {product.title}</Link>
        </div>
      );
    }

    const relatedModels = product.models.filter(m => m.slug !== modelSlug);
    const allOtherModels = Object.values(productData).flatMap(p => p.models).filter(m => m.slug !== modelSlug);
    const related = slug === 'solar-heat-pump-water-heater' ? [] : (relatedModels.length > 0 ? relatedModels : allOtherModels.slice(0, 2));

    if (modelSlug === 'western-solar-aux') {
      return <WesternSolarAuxDetail model={model} category={product} />;
    }

    if (modelSlug === 'western-solar-ultra') {
      return <WesternSolarUltraDetail model={model} category={product} />;
    }

    if (modelSlug === 'solarizer-value') {
      return <SolarizerValueDetail model={model} category={product} />;
    }

    if (modelSlug === 'solarizer-spring') {
      return <SolarizerSpringDetail model={model} category={product} />;
    }

    if (modelSlug === 'solarizer-ultra') {
      return <SolarizerUltraDetail model={model} category={product} />;
    }

    return <ModelSubPage model={model} category={product} relatedModels={related} />;
  }

  if (slug === 'solar-heat-pump-water-heater') {
    return <SolarHeatPumpCategoryDetail product={product} slug={slug} />;
  }

  // Category page
  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <img 
          src={slug === 'solar-flat-plate-collector' ? "/bans/solar-ban.jpeg" : "/bans/etc-ban.jpeg"} 
          alt={product.title} 
          className="w-full h-auto block" 
        />
      </section>

      {/* Back + Description */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="readable-container px-4">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 font-medium mb-8 hover:underline"
            style={{ color: "#003300" }}
          >
            <ArrowLeft size={18} /> Back
          </button>
          <ScrollReveal>
            {slug === 'solar-evacuated-tube-collector' ? (
              <div className="text-center mb-16">
                <h2 className="font-bold text-2xl md:text-3xl mb-8 uppercase" style={{ color: "#2b5a91" }}>
                  WESTERN SOLAR™ – ETC SOLAR WATER HEATER
                </h2>
                <div className="readable-container space-y-8 leading-relaxed">
                  <p className="text-justify">
                    Western Solar - Solar Water Heaters combine advanced ETC technology with superior engineering to deliver high-efficiency, cost-effective hot water for modern homes and commercial spaces. Trusted by builders and homeowners alike, these systems perform reliably across all water conditions and are available in multiple capacities.
                  </p>
                  <p className="text-justify">
                    The premium Western Solar UltraTuff PRO model features a diamond glass enameled coated inner tank, ensuring exceptional durability, corrosion resistance, and consistently clean, hygienic hot water making it a smart, long-term investment in performance and reliability.
                  </p>
                </div>
              </div>
            ) : slug === 'solar-flat-plate-collector' ? (
              <div className="text-center mb-16">
                <h2 className="font-bold text-2xl md:text-3xl mb-4 uppercase" style={{ color: "#2b5a91" }}>
                  SOLARIZER - HEAT PUMP SERIES
                </h2>
                <h3 className="font-bold text-xl md:text-2xl mb-6" style={{ color: "#2b5a91" }}>
                  Safety at the forefront
                </h3>
                <p className="max-w-3xl mx-auto text-base md:text-lg leading-relaxed text-center mb-8" style={{ color: "#2b5a91" }}>
                  We bring the most premium and international standard solar water heater in India, engineered after years of research with the highest achievable quality
                </p>
                <div className="readable-container space-y-8 leading-relaxed mt-8">
                  <p className="text-justify">
                    Solarizer solar water heaters from Emmvee Solar Systems represents one of India's most trusted and technologically advanced solar water heating solutions. These are premium, high-efficiency systems engineered to international standards, combining advanced collector technology with durable glass enamel coated storage tanks. Built for superior corrosion resistance, hygiene, and long service life across varied water conditions, they ensure reliable, consistent hot water while significantly reducing electricity consumption and carbon footprint. Designed to meet modern hot water demands, Solarizer systems deliver a perfect balance of efficiency, durability, and long-term performance.
                  </p>
                  <p className="text-justify">
                    <strong>Western Solar Systems</strong> is an <em>Authorized Distributor and Service Provider</em> for Emmvee Solar Systems providing services across North Karnataka, Goa, and Maharashtra, offering end-to-end solutions from system selection and installation to dedicated after-sales service ensuring complete customer satisfaction and long-term performance.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-base leading-relaxed mb-10" style={{ color: "#000", textAlign: "justify" }}>
                {product.description}
              </p>
            )}

            {/* Available Models */}
            <h2 className="font-bold text-3xl text-center mb-2" style={{ color: "#000" }}>
              Available Models
            </h2>
            <div className="w-32 h-1 mx-auto mb-8 rounded-full" style={{ background: "linear-gradient(90deg, #003300, #FFD700)" }} />

            <div className="flex flex-wrap justify-center gap-8">
              {product.models.map((model) => (
                <Link
                  key={model.slug}
                  to={`/products/${slug}/${model.slug}`}
                  className="group block transition-all p-4 text-center bg-transparent w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[420px]"
                  style={{ background: "#FFFFFF", border: "none", boxShadow: "none" }}
                >
                  <img 
                    src={model.image} 
                    alt={model.name} 
                    className="w-full max-w-full h-96 mb-8 transition-transform group-hover:scale-[1.15] duration-500" 
                    style={{ objectFit: "contain", background: "transparent", display: "block", margin: "auto", border: "none", boxShadow: "none" }}
                  />
                  <h3 className="font-bold text-2xl mb-4" style={{ color: "#000" }}>{model.name}</h3>
                  <span className="inline-flex items-center justify-center font-bold text-sm px-8 py-3 rounded-full bg-[#FFD700] text-[#003300] group-hover:bg-[#003300] group-hover:text-white transition-all shadow-md active:scale-95 uppercase tracking-wide">
                    View Details →
                  </span>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
