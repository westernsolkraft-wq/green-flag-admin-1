import { ScrollReveal } from "@/components/website/ScrollReveal";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const productSlides = [
  "/images/hero-slide2.jpg",
  "/images/hero-slide4.jpg",
  "/images/hero-slide6.jpg",
];

const thermalProducts = [
  {
    title: "Solar Evacuated Tube Collector",
    image: "/images/ws-final/ws-aux-final.png",
    description: "Advanced ETC technology for efficient water heating. Economical model most preferred by builders and developers.",
    subcategories: ["WESTERN SOLAR AUX", "ULTRA TUFF - PRO"],
    slug: "solar-evacuated-tube-collector",
  },
  {
    title: "Solar Flat Plate Collector",
    image: "/sol/sol-spring.png",
    description: "Durable flat plate technology for consistent hot water supply with long-lasting performance.",
    subcategories: ["Solarizer Value", "Solarizer Spring", "Solarizer Ultra"],
    slug: "solar-flat-plate-collector",
  },
  {
    title: "Solar & Heat Pump Water Heater",
    image: "/images/Hybrid Solar with Heat Pump.png",
    description: "Hybrid solutions combining solar and heat pump technology for maximum efficiency.",
    subcategories: ["Hybrid Heat Pump System"],
    slug: "solar-heat-pump-water-heater",
  },
];

function ProductCard({ product }: { product: typeof thermalProducts[0] }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-gray-200 hover:border-green-800 hover:shadow-lg transition-all duration-300 overflow-hidden h-full"
      style={{ fontFamily: "Cambria, serif" }}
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
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-xl mt-2 mb-2 transition-colors" style={{ color: "#000" }}>{product.title}</h3>
        <p className="text-base mt-2 mb-2 flex-1" style={{ color: "#000" }}>{product.description}</p>
        <div className="space-y-1.5 mt-4">
          <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: "#003300" }}>Models:</p>
          {product.subcategories.map((sub) => (
            <span key={sub} className="inline-block text-sm bg-gray-100 px-2.5 py-1 rounded-full mr-1.5 mb-1" style={{ color: "#000" }}>
              {sub}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center text-base font-medium group-hover:gap-2 transition-all" style={{ color: "#003300" }}>
            View Details <ArrowRight size={14} className="ml-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProductsPage() {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % productSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Page Header - Carousel */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[75vh] lg:h-[85vh] overflow-hidden">
        {productSlides.map((slide, i) => (
          <img
            key={slide}
            src={slide}
            alt={`Solar installations product slide ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === heroIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {productSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === heroIndex ? "w-6" : ""
              }`}
              style={{ backgroundColor: i === heroIndex ? "#FFD700" : "rgba(255,255,255,0.5)" }}
            />
          ))}
        </div>
      </section>

      {/* Solar Water Heating Systems */}
      <section className="py-16" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-4xl mb-2" style={{ color: "#000" }}>
              Solar Water Heating Systems
            </h2>
            <p className="mb-10 text-base" style={{ color: "#000" }}>
              This technology captures the heat energy from the sun and uses it for heating water / liquid.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {thermalProducts.map((product, i) => (
              <ScrollReveal key={product.title} delay={i * 0.1} direction="scale" className="h-full">
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: "#003300" }}>
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="font-bold text-3xl mb-4" style={{ color: "#ffffff" }}>Need Help Choosing?</h2>
            <p className="mb-8 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.8)" }}>
              Our sales team can help you find the perfect solar solution for your needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm"
              style={{ backgroundColor: "#FFD700", color: "#000" }}
            >
              Contact Sales <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
