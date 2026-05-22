import { ScrollReveal } from "@/components/website/ScrollReveal";
import { Target, Eye, Heart, Award, Users, Wrench, CreditCard, Globe, UserPlus, Shield } from "lucide-react";

const missionText = "To deliver smart, reliable renewable energy solutions that accelerate solar adoption, reduce carbon footprint, and ensure superior quality with timely execution—positioning Western Solar Systems as the preferred choice for customers and partners.";

const visionText = "To lead the transition toward sustainable and energy-efficient living through affordable, accessible, and innovative solar solutions, while building a strong network of global partnerships and trusted dealers for a greener future.";

const valuesText = "We are guided by integrity, trust, uncompromising quality, and a customer-first approach in every solution we deliver. Our commitment to responsible practices, safety, and dependable service fosters long-term relationships and confidence.";

const whyChooseUs = [
  { icon: Award, title: "Proven Industry Experience", text: "Over a decade of expertise in delivering reliable solar solutions across residential, commercial, and institutional sectors." },
  { icon: Shield, title: "Best-in-Class Products", text: "All products strictly follow BIS norms and Government of India guidelines, ensuring top-quality standards and customized solutions." },
  { icon: Globe, title: "Trusted Brand Associations", text: "We partner only with established solar brands with proven performance and strong market credibility." },
  { icon: Wrench, title: "Strong Service Support Team", text: "Dedicated in-house engineers ensure fast support, maintenance, and long-term reliability." },
  { icon: UserPlus, title: "Strong Dealer Network", text: "Wide dealer network across Karnataka, Maharashtra, and Goa ensures local support and accessibility." },
  { icon: CreditCard, title: "Competitive Pricing + Trust", text: "Premium quality solutions at competitive pricing with high efficiency and durability." },
  { icon: Users, title: "Easy Finance Options", text: "Hassle-free financing through NBFCs and banks with quick approvals." },
  { icon: Globe, title: "Sustainability Commitment", text: "Focused on reducing carbon footprint through clean and innovative energy solutions." },
];

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Page Header */}
      <section className="relative overflow-hidden">
        <img src="/images/hero-slide1.jpg" alt="Solar installations" className="w-full h-auto block" />
      </section>

      <section className="py-16" style={{ backgroundColor: "#fff" }}>
        <div className="readable-container px-4">
          <ScrollReveal>
            <div className="space-y-6 leading-relaxed">
              <p style={{ textAlign: "justify" }}>Western Solar Systems is a professionally driven clean energy company built on a strong foundation of integrity, technical expertise, and long-term vision, with over a decade of industry experience. We have established ourselves as a trusted name across Karnataka, Maharashtra, and Goa, delivering reliable, efficient, and cost-effective solar solutions for residential, commercial, and institutional applications.</p>
              <p style={{ textAlign: "justify" }}>We operate extensively across these three states, offering customized solar solutions designed for both residential and commercial segments to meet real-world requirements. As a customer-centric organization, we are committed to offering high-quality products at competitive pricing without compromising on performance or service standards.</p>
              <p style={{ textAlign: "justify" }}>We associate with leading and trusted brands after doing meticulous evaluation of product quality, performance, reliability, and market credibility. All our solutions adhere strictly to Bureau of Indian Standards (BIS) norms and Government of India guidelines, ensuring compliance with the highest industry benchmarks and uninterrupted performance.</p>
              <p style={{ textAlign: "justify" }}>Customer satisfaction and after-sales excellence are at the core of our operations. Supported by a skilled in-house service team, we ensure prompt response, efficient maintenance, and long-term system reliability.</p>
              <p style={{ textAlign: "justify" }}>Our products are widely trusted across domestic and commercial segments. We have built a strong dealer network across Karnataka, Maharashtra, and Goa based on trust, performance, and long-term partnerships. Dealers are selected through a structured evaluation process based on credibility, service capability, and market reputation.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <ScrollReveal delay={0}>
              <div className="p-8 rounded-2xl bg-white border border-gray-200 h-full">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(0,51,0,0.1)" }}>
                  <Target size={28} style={{ color: "#003300" }} />
                </div>
                <h3 className="font-bold text-xl mb-4" style={{ color: "#000" }}>Our Mission</h3>
                <p className="text-base" style={{ color: "#000", textAlign: "justify" }}>{missionText}</p>
              </div>
            </ScrollReveal>

            {/* Vision */}
            <ScrollReveal delay={0.1}>
              <div className="p-8 rounded-2xl bg-white border border-gray-200 h-full">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(0,51,0,0.1)" }}>
                  <Eye size={28} style={{ color: "#003300" }} />
                </div>
                <h3 className="font-bold text-xl mb-4" style={{ color: "#000" }}>Our Vision</h3>
                <p className="text-base" style={{ color: "#000", textAlign: "justify" }}>{visionText}</p>
              </div>
            </ScrollReveal>

            {/* Values */}
            <ScrollReveal delay={0.2}>
              <div className="p-8 rounded-2xl bg-white border border-gray-200 h-full">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(0,51,0,0.1)" }}>
                  <Heart size={28} style={{ color: "#003300" }} />
                </div>
                <h3 className="font-bold text-xl mb-4" style={{ color: "#000" }}>Our Core Values</h3>
                <p className="text-base" style={{ color: "#000", textAlign: "justify" }}>{valuesText}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-4xl text-center mb-12" style={{ color: "#000" }}>
              Why Choose Western Solar Systems?
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 readable-container">
            {whyChooseUs.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.05}>
                <div className="flex items-start gap-4 p-6 rounded-xl bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(0,51,0,0.1)" }}>
                    <item.icon size={20} style={{ color: "#003300" }} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1" style={{ color: "#000" }}>{item.title}</h4>
                    <p className="text-sm" style={{ color: "#000" }}>{item.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
