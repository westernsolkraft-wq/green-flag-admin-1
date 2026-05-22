import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote, ChevronLeft, ChevronRight, CheckSquare, X, PenSquare } from "lucide-react";
import { ScrollReveal } from "@/components/website/ScrollReveal";
import { useState, useEffect, useCallback } from "react";
import { sendToWhatsApp } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

const heroSlides = [
  "/images/hero-slide1.jpg",
  "/images/hero-slide2.jpg",
  "/images/hero-slide3.jpg",
  "/images/hero-slide4.jpg",
  "/images/hero-slide6.jpg",
];

const products = [
  {
    title: "Solar Evacuated Tube Collector",
    image: "/images/ws-final/ws-aux-final.png",
    description: "Advanced ETC technology for efficient water heating solutions",
    link: "/products/solar-evacuated-tube-collector",
  },
  {
    title: "Solar Flat Plate Collector",
    image: "/sol/sol-spring.png",
    description: "Durable flat plate technology for consistent hot water supply",
    link: "/products/solar-flat-plate-collector",
  },
  {
    title: "Solar & Heat Pump Water Heater",
    image: "/images/Hybrid Solar with Heat Pump.png",
    description: "Hybrid solutions combining solar and heat pump technology",
    link: "/products/solar-heat-pump-water-heater",
  },
];

const services = [
  {
    title: "1. Easy Financing for Solar Systems",
    description: "Go solar without heavy upfront costs. We offer flexible financing options with quick approvals so you can start saving immediately.",
    cta: "Apply for Financing Now",
  },
  {
    title: "2. Installation & Maintenance (I&M)",
    description: "Professional installation is just the beginning. We ensure your solar water heaters, heat pumps, and solar power systems run efficiently with expert maintenance and AMC plans.",
    cta: "Book Installation / AMC",
  },
  {
    title: "3. Shifting of Existing Solar Systems",
    description: "Moving to a new place? Don't leave your investment behind. We safely dismantle, transport, and reinstall your system with minimal downtime.",
    cta: "Request a Site Visit",
  },
  {
    title: "4. Comprehensive Solar Service Packages",
    description: "Keep your system performing like new. We service all makes and models with skilled engineers and genuine spare parts.",
    cta: "Schedule a Service",
  },
];

const reviews = [
  {
    name: "Vasudev. V",
    text: "We had a pleasant experience dealing with western solar systems! The product quality is outstanding, water heats quickly, and the pricing is very reasonable. The staff was polite and supportive throughout the process. We highly recommend, they guided us to do plumbing work from the date of booking till commissioning",
    rating: 5,
  },
  {
    name: "Kajal Patil",
    text: "Purchased a solar water heater from Western Solar Systems and I’m very satisfied. Great quality product, affordable price, and prompt service support. The team guided us properly from installation to usage.",
    rating: 5,
  },
  {
    name: "Manohar Kumbar",
    text: "Very happy with the service and product from Western Solar Systems. Professional and responsive staff. The solar water heater works perfectly as expected for our borewell water without spending on a water softener and is worth the investment.",
    rating: 5,
  },
  {
    name: "Abhijeet Desai",
    text: "We experienced that we took our best decision to buy from western solar systems. Good product quality, excellent customer support, and very competitive pricing compared to other brands in the market. Installation was smooth and the staff was very helpful.",
    rating: 5,
  },
  {
    name: "Varsha Jadhav",
    text: "We are highly impressed with western solar systems. The solar water heater performance is excellent, customer service is quick, and the staff behavior is friendly and professional. Totally satisfied!",
    rating: 5,
  },
  {
    name: "Nelson",
    text: "Western solar products are reliable their after-sales support is good. The prices are fair, and the team handles customers well. We had a good experience and we strongly recommend it!",
    rating: 5,
  },
  {
    name: "S. Karan",
    text: "Good service experience with Western Solar Systems. The staff explained everything clearly, installation was on time, and the product quality exceeded expectations.",
    rating: 5,
  },
  {
    name: "Prashant Tendulkar",
    text: "Really satisfied with their UltraTuff PRO Model of solar water heater. Excellent build quality, reasonable pricing, and very supportive staff. Great service experience overall!",
    rating: 5,
  },
  {
    name: "Mahalaxmi. P",
    text: "Western Solar delivered exactly what they promised. The product quality is amazing and the customer support team is very responsive and helpful.",
    rating: 5,
  },
  {
    name: "K. Subramanyam",
    text: "Highly recommended for anyone looking for a solar water heater. Affordable prices, professional staff, and excellent after-sales service.",
    rating: 5,
  },
  {
    name: "M. Paravati",
    text: "Very good experience with Western Solar Systems. The price as compared to the market was very reasonable. The payment process was comfortable and the installation process was smooth, the staff handled everything professionally.",
    rating: 5,
  },
  {
    name: "Akshata Bhat",
    text: "The solar water heater works perfectly as expected. The system has an elegant look, the quality is too great and team is well experienced in their work.",
    rating: 5,
  },
  {
    name: "Ganesha Bhat",
    text: "Excellent customer service and quality products. After placing order within a day the product was delivered, installed and commissioned, They have a great team coordination, polite & knowledgeable, Keep up the good work",
    rating: 5,
  },
  {
    name: "Joseph D'souza",
    text: "Purchased a solar water heater recently from Western Solar Systems Excellent service from start to finish and I’m completely satisfied with the performance and service.",
    rating: 5,
  },
  {
    name: "Ali Ahmed Mulla",
    text: "Western Solar has a very professional team. Our Place of installation was less and complicated. The team guided us properly and ensured smooth installation. Good quality solar water heater at a fair price. The service support after installation is also excellent.",
    rating: 5,
  },
  {
    name: "Anwar Shaikh",
    text: "Appreciate the quality one of the best solar system providers. Friendly staff, quick installation, and reliable product performance. Completely satisfied with the purchase. Quality of product is too good.",
    rating: 5,
  },
  {
    name: "S. Kartikeya",
    text: "Affordable and efficient solar water heater. They provide genuine products and not compactable or alternate spares. Well trained and polite staff. The quality and performance are excellent.",
    rating: 5,
  },
  {
    name: "Tanaji Patil",
    text: "Happy with the service and product performance. Staff behavior was professional and installation was completed on time.Great experience with pricing, quality, and customer support.",
    rating: 5,
  },
  {
    name: "Pragati Naik",
    text: "Satisfied with both the product and service. The staff is friendly and the quality is impressive. The product works efficiently and the installation team did a fantastic job. Good work Western Solar Systems!",
    rating: 5,
  },
];

const customerLogos = [
  { src: "/images/brand-logo/Picture1.jpg", alt: "Customer Logo 1" },
  { src: "/images/brand-logo/Picture3.png", alt: "Customer Logo 3" },
  { src: "/images/brand-logo/Picture4.png", alt: "Customer Logo 4" },
  { src: "/images/brand-logo/Picture5.png", alt: "Customer Logo 5" },
  { src: "/images/brand-logo/Picture6.jpg", alt: "Customer Logo 6" },
  { src: "/images/brand-logo/Picture7.jpg", alt: "Customer Logo 7" },
  { src: "/images/brand-logo/Picture8.png", alt: "Customer Logo 8" },
  { src: "/images/brand-logo/Picture9.png", alt: "Customer Logo 9" },
  { src: "/images/brand-logo/Picture10.jpg", alt: "Customer Logo 10" },
  { src: "/images/brand-logo/Picture12.jpg", alt: "Customer Logo 11" },
  { src: "/images/brand-logo/Picture13.png", alt: "Customer Logo 12" },
  { src: "/images/brand-logo/Rashtriya-Military-School-Belgaum.png", alt: "Customer Logo 14" },
  { src: "/images/brand-logo/Vaswani1.jpg", alt: "Customer Logo 15" },
  { src: "/images/brand-logo/brand-banner1.jpeg", alt: "Customer Logo 16" },
  { src: "/images/brand-logo/brand-banner3.jpg", alt: "Customer Logo 17" },
  { src: "/images/brand-logo/brand-banner4.jpg", alt: "Customer Logo 18" },
];

export default function HomePage() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupForm, setPopupForm] = useState({ name: "", email: "", phone: "", message: "" });
  const { toast } = useToast();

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

  const isValidPhone = (p: string) => getPhoneError(p) === "" && p.trim().length > 0;
  const isValidEmail = (e: string) => getEmailError(e) === "";
  const isValidName = (n: string) => getNameError(n) === "" && n.trim().length > 0;
  const isPopupValid = () => isValidName(popupForm.name) && isValidPhone(popupForm.phone) && isValidEmail(popupForm.email);

  const nextReview = useCallback(() => {
    setReviewIndex((prev) => (prev + 2) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Show popup on page load
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePopupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPopupValid()) return;
    sendToWhatsApp({
      Name: popupForm.name,
      Phone: popupForm.phone,
      Email: popupForm.email,
      Message: popupForm.message,
    });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setPopupForm({ name: "", email: "", phone: "", message: "" });
    setShowPopup(false);
  };

  const visibleReviews = [
    reviews[reviewIndex % reviews.length],
    reviews[(reviewIndex + 1) % reviews.length],
  ];

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Popup Modal - like reference */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full mx-4 relative overflow-hidden" style={{ fontFamily: "Cambria, serif" }}>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: "#003300" }}>
              <div className="flex items-center gap-2">
                <PenSquare size={18} style={{ color: "#FFD700" }} />
                <h3 className="font-bold text-base" style={{ color: "#FFD700" }}>Make an appointment</h3>
              </div>
              <button onClick={() => setShowPopup(false)} className="text-white hover:text-yellow-300 font-bold text-xl">
                <X size={20} />
              </button>
            </div>
            {/* Content */}
            <div className="p-6 flex gap-6">
              {/* Girl image */}
              <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-36">
                <img src="/images/service-girl.png" alt="Customer Service" className="w-32 h-auto" />
                <p className="text-xs text-center mt-2" style={{ color: "#000" }}>
                  For an Enquiries Or Complaints. Fill up the form.
                </p>
              </div>
              {/* Form */}
              <form className="flex-1 space-y-3" onSubmit={handlePopupSubmit}>
                <input type="text" placeholder="Enter full name" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={popupForm.name} onChange={e => setPopupForm({ ...popupForm, name: e.target.value })} />
                {popupForm.name && getNameError(popupForm.name) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getNameError(popupForm.name)}</p>
                )}
                <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={popupForm.email} onChange={e => setPopupForm({ ...popupForm, email: e.target.value })} />
                {popupForm.email && getEmailError(popupForm.email) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getEmailError(popupForm.email)}</p>
                )}
                <input type="tel" placeholder="Phone Number" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={popupForm.phone} onChange={e => setPopupForm({ ...popupForm, phone: e.target.value.slice(0, 10) })} />
                {popupForm.phone && getPhoneError(popupForm.phone) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getPhoneError(popupForm.phone)}</p>
                )}
                <textarea rows={3} placeholder="Message" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" value={popupForm.message} onChange={e => setPopupForm({ ...popupForm, message: e.target.value })} />
                <button type="submit" disabled={!isPopupValid()} className="w-full py-2.5 rounded font-bold text-sm uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: "#003300", color: "#FFD700" }}>
                  SUBMIT
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section - Image Carousel */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[85vh] overflow-hidden">
        {heroSlides.map((slide, i) => (
          <img
            key={slide}
            src={slide}
            alt={`Western Solar Systems installation ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === heroIndex ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-black text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-2" style={{ color: "#fff" }}>
                Western Solar Systems
              </h1>
              <p className="text-lg md:text-xl mb-4" style={{ color: "#FFD700" }}>
                Authorised Stockiest & Distributors for N. Karnataka, Maharashtra & Goa
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-sm" style={{ backgroundColor: "#FFD700", color: "#000" }}>
                  Explore Products <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-sm border-2" style={{ borderColor: "#fff", color: "#fff" }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === heroIndex ? "w-6" : ""
                }`}
              style={{ backgroundColor: i === heroIndex ? "#FFD700" : "rgba(255,255,255,0.5)" }}
            />
          ))}
        </div>
      </section>

      {/* Our Products Section */}
      <section className="py-16" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-4xl text-center mb-8 uppercase" style={{ color: "#003300" }}>
              OUR PRODUCTS
            </h2>
            
            <div className="readable-container space-y-6 text-justify mb-12">
              <p>
                Western Solar Systems is a trusted solar solutions integrator, backed by a team of highly skilled professionals with over a decade of proven industry experience. Our strong partnerships with leading and established brands in the solar sector enable us to deliver solutions that are safe, durable, cost-effective, and highly reliable.
              </p>
              
              <p>
                All our products comply with the standards set by the Bureau of Indian Standards and are aligned with Government of India regulations, ensuring quality and performance you can depend on. Our solutions are widely accepted across both residential and commercial segments.
              </p>
              
              <p>
                Our solar portfolio is strategically designed to meet diverse energy requirements across homes, businesses, institutions, and industrial applications.
              </p>
            </div>

            <div className="readable-container mb-10">
              <h3 className="font-bold text-xl md:text-2xl mb-4 uppercase" style={{ color: "#003300" }}>
                OUR WESTERN SOLAR - SOLAR WATER HEATING SYSTEMS:
              </h3>
              <p className="leading-relaxed" style={{ textAlign: "justify" }}>
                An efficient and sustainable technology that harnesses solar thermal energy to heat water, reducing electricity consumption, operating costs, and carbon footprint. Designed for performance, durability, and long-term savings, our Solar Water Heating Systems provide reliable and energy-efficient hot water solutions for both domestic and industrial applications.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <ScrollReveal key={product.title} delay={i * 0.1} direction="scale" className="h-full">
                <Link
                  to={product.link}
                  className="group flex flex-col rounded-lg bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden h-full"
                >
                  <div className="w-full flex items-center justify-center bg-transparent" style={{ height: "220px" }}>
                    <img
                      src={product.image}
                      alt={product.title}
                      className={`max-w-full max-h-full transition-transform duration-500 ${
                        product.title === "Solar Evacuated Tube Collector" 
                          ? "group-hover:scale-110" 
                          : product.title === "Solar Flat Plate Collector"
                          ? "scale-[1.7] group-hover:scale-[1.8]"
                          : "scale-[1.55] group-hover:scale-[1.65] -mt-6"
                      }`}
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <div className="p-4 text-center flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-lg" style={{ color: "#003300" }}>
                      {product.title}
                    </h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services - Girl image left + green tick services right - 3 column layout */}
      <section className="py-16" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Girl Image - 1 column */}
            <ScrollReveal direction="left">
              <div className="flex justify-center">
                <img
                  src="/images/service-girl.png"
                  alt="Customer Service"
                  className="max-w-[280px] w-full"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>

            {/* Services - 2 columns */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <ScrollReveal key={service.title} direction="right">
                    <div className="flex gap-3">
                      <div className="shrink-0 mt-0.5">
                        <CheckSquare size={32} style={{ color: "#4CAF50" }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base mb-1" style={{ color: "#000" }}>{service.title}</h3>
                        <p className="text-sm leading-relaxed mb-2" style={{ color: "#000", textAlign: "justify" }}>{service.description}</p>
                        <p className="text-sm italic flex items-center gap-1" style={{ color: "#003300" }}>
                          <span style={{ color: "#FFD700" }}>👉</span> <em>{service.cta}</em>
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-4xl text-center mb-10" style={{ color: "#000" }}>
              What Our Customers Say
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleReviews.map((review, i) => (
                <div
                  key={`${reviewIndex}-${i}`}
                  className="p-6 rounded-lg bg-white border border-gray-200 animate-fade-in"
                >
                  <Quote className="mb-3" size={32} style={{ color: "#003300", opacity: 0.2 }} />
                  <p className="mb-4 italic text-sm" style={{ color: "#555" }}>"{review.text}"</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: review.rating }).map((_, s) => (
                        <Star key={s} size={16} style={{ color: "#FFD700", fill: "#FFD700" }} />
                      ))}
                    </div>
                    <div>
                      <span className="font-bold text-sm block" style={{ color: "#000" }}>— {review.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-6 gap-3">
              <button
                onClick={() => setReviewIndex((p) => (p - 2 + reviews.length) % reviews.length)}
                className="p-2 rounded-full transition-colors"
                style={{ backgroundColor: "#e5e5e5" }}
              >
                <ChevronLeft size={20} style={{ color: "#003300" }} />
              </button>
              <button
                onClick={nextReview}
                className="p-2 rounded-full transition-colors"
                style={{ backgroundColor: "#e5e5e5" }}
              >
                <ChevronRight size={20} style={{ color: "#003300" }} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Associate Brands - Logo Slider */}
      <section className="py-12 overflow-hidden" style={{ backgroundColor: "#fff" }}>
        <ScrollReveal>
          <h2 className="font-bold text-3xl md:text-4xl text-center mb-8 uppercase" style={{ color: "#003300" }}>
            Trusted By Our Valued Customers
          </h2>
        </ScrollReveal>

        <div className="relative">
          <div className="flex animate-scroll-brands items-center" style={{ width: "max-content" }}>
            {[...customerLogos, ...customerLogos].map((brand, i) => (
              <div key={i} className="flex-shrink-0 flex items-center justify-center" style={{ width: "180px", marginRight: "48px" }}>
                <img
                  src={brand.src}
                  alt={brand.alt}
                  className="h-16 md:h-20 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: "#003300" }}>
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-4xl mb-4" style={{ color: "#fff" }}>Ready to Go Solar?</h2>
            <p className="max-w-xl mx-auto mb-8 text-lg" style={{ color: "rgba(255,255,255,0.8)" }}>
              Join thousands of satisfied customers who have switched to clean solar energy with Western Solar Systems.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-sm" style={{ backgroundColor: "#FFD700", color: "#000" }}>
                Get a Free Quote
              </Link>
              <Link to="/online-warranty" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-sm border-2" style={{ borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}>
                Online Warranty
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Google Maps Section - Full Width */}
      <section>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.1504234567!2d74.5!3d15.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDUxJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" title="Western Solar Systems Location"
        />
      </section>
    </div>
  );
}
