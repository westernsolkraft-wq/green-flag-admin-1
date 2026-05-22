import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      {/* Main Footer - light mint green textured background, dark forest text */}
      <div
        style={{
          backgroundColor: "#dff0d3",
          backgroundImage:
            "radial-gradient(rgba(11,61,26,0.06) 1px, transparent 1px), linear-gradient(180deg, #e6f5d8 0%, #d8ecca 100%)",
          backgroundSize: "14px 14px, auto",
          color: "#0b3d1a",
        }}
      >
        <div className="container mx-auto px-4 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* About Us */}
            <div>
              <h4 className="font-bold text-xl mb-4 uppercase" style={{ color: "#0b3d1a" }}>About Us</h4>
              <p className="text-base leading-relaxed" style={{ color: "#0b3d1a", textAlign: "justify" }}>
                Western Solar Systems is associated with the best and dominant brands in the Solar Sector, as their authorized stockiest and distributors handling their network across Karnataka, Goa and Maharashtra states.
              </p>
              <div className="flex items-center gap-5 mt-5">
                <img src="/images/msme-1.png" alt="MSME, Ministry of MSME, Govt. of India" className="h-16 w-auto object-contain" />
                <img src="/images/lion.png" alt="Make in India" className="h-16 w-auto object-contain" />
              </div>
            </div>

            {/* Our Branches */}
            <div>
              <h4 className="font-bold text-xl mb-4 uppercase" style={{ color: "#0b3d1a" }}>Our Branches</h4>
              <ul className="space-y-3 text-base" style={{ color: "#0b3d1a" }}>
                <li>Belgaum, Karnataka</li>
                <li>Bangalore, Karnataka</li>
                <li>Tivim, Goa</li>
                <li>Kolhapur, Maharashtra</li>
              </ul>
            </div>

            {/* Information */}
            <div>
              <h4 className="font-bold text-xl mb-4 uppercase" style={{ color: "#0b3d1a" }}>Information</h4>
              <ul className="space-y-3 text-base" style={{ color: "#0b3d1a" }}>
                <li><Link to="/about" className="hover:underline transition-colors">About Us</Link></li>
                <li><Link to="/products" className="hover:underline transition-colors">Products</Link></li>
                <li><Link to="/services" className="hover:underline transition-colors">Services</Link></li>
                <li><Link to="/contact" className="hover:underline transition-colors">Contact</Link></li>
                <li><Link to="/online-warranty" className="hover:underline transition-colors">Warranty Registration</Link></li>
              </ul>
              <div className="flex items-center gap-3 mt-6">
                {/* Facebook - official blue */}
                <a
                  href="https://www.facebook.com/westernsolars/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center justify-center rounded-full hover:opacity-80 transition-opacity"
                  style={{ width: 32, height: 32, backgroundColor: "#1877F2" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                {/* Instagram - official gradient */}
                <a
                  href="https://www.instagram.com/westernsolarsystems/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center rounded-lg hover:opacity-80 transition-opacity"
                  style={{
                    width: 32,
                    height: 32,
                    background:
                      "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                {/* LinkedIn - official blue */}
                <a
                  href="https://www.linkedin.com/in/westernsolar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center rounded hover:opacity-80 transition-opacity"
                  style={{ width: 32, height: 32, backgroundColor: "#0A66C2" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                {/* Google Business - official blue */}
                <a
                  href="https://www.google.com/search?q=google+western+solar+systems"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Business"
                  className="inline-flex items-center justify-center rounded-full hover:opacity-80 transition-opacity"
                  style={{ width: 32, height: 32, backgroundColor: "#4285F4" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-2.12 5.4-7.84 5.4-4.92 0-8.96-4.08-8.96-9.12s4.04-9.12 8.96-9.12c2.8 0 4.68 1.16 5.72 2.16l2.56-2.52C19.12 2.12 16.08 1 12.48 1 6.48 1 1.6 5.92 1.6 12s4.88 11 10.88 11c6.28 0 10.44-4.44 10.44-10.64 0-.72-.08-1.28-.2-1.84h-10.24z"/></svg>
                </a>
              </div>
            </div>

            {/* Our Location & Contacts */}
            <div>
              <h4 className="font-bold text-xl mb-4 uppercase" style={{ color: "#0b3d1a" }}>Our Location</h4>
              <p className="text-base mb-1" style={{ color: "#0b3d1a" }}>
                CTS 3368/1, Opp RLS College, College Road
              </p>
              <p className="text-base mb-5" style={{ color: "#0b3d1a", textAlign: "justify" }}>
                Landmark: Next To Pavan Hotel, Belgaum - 590002, Karnataka, India
              </p>

              <h4 className="font-bold text-xl mb-3 uppercase" style={{ color: "#0b3d1a" }}>Our Contacts</h4>
              <ul className="space-y-3 text-base" style={{ color: "#0b3d1a" }}>
                <li className="flex items-center gap-2">
                  <Phone size={18} className="shrink-0" style={{ color: "#0b3d1a" }} />
                  <div className="flex flex-col">
                    <a href="tel:08314211109" className="hover:underline transition-colors">0831 4211109</a>
                    <a href="tel:8884211109" className="hover:underline transition-colors">8884211109</a>
                    <a href="tel:9964204455" className="hover:underline transition-colors">9964204455</a>
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={18} className="shrink-0" style={{ color: "#0b3d1a" }} />
                  <a href="mailto:westernsolarsystems@gmail.com" className="hover:underline transition-colors break-all">westernsolarsystems@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - dark forest green */}
      <div style={{ backgroundColor: "#0b3d1a" }} className="text-center py-3">
        <p className="text-sm" style={{ color: "#ffffff", fontFamily: "Cambria, serif" }}>
          © Copyright - Western Solar Systems. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
