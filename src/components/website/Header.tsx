import { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Info, Package, Settings, Shield, Users, Mail, Search } from "lucide-react";
import { AppointmentModal } from "./AppointmentModal";

const navItems = [
  { label: "About Us", path: "/about", icon: Info },
  { label: "Products", path: "/products", icon: Package },
  { label: "Services", path: "/services", icon: Settings },
  { label: "Online Warranty", path: "/online-warranty", icon: Shield },
  { label: "Dealer", path: "/dealer", icon: Users },
  { label: "Contact", path: "/contact", icon: Mail },
];

const SITE_INDEX: { label: string; path: string; keywords: string[] }[] = [
  { label: "Home", path: "/", keywords: ["home", "main"] },
  { label: "About Us", path: "/about", keywords: ["about", "company", "mission", "vision"] },
  { label: "Products", path: "/products", keywords: ["products", "etc", "fpc", "heat pump", "solar water heater"] },
  { label: "Solar Evacuated Tube Collector", path: "/products/solar-evacuated-tube-collector", keywords: ["etc", "evacuated tube", "ultra-tuff", "aux"] },
  { label: "Solar Flat Plate Collector", path: "/products/solar-flat-plate-collector", keywords: ["fpc", "flat plate"] },
  { label: "Solar & Heat Pump Water Heater", path: "/products/solar-heat-pump-water-heater", keywords: ["heat pump", "hybrid"] },
  { label: "Services", path: "/services", keywords: ["services", "installation", "maintenance", "amc", "shifting", "financing"] },
  { label: "Online Warranty", path: "/online-warranty", keywords: ["warranty", "register", "ultra-tuff", "value-av"] },
  { label: "Dealer", path: "/dealer", keywords: ["dealer", "partnership", "distributor"] },
  { label: "Contact", path: "/contact", keywords: ["contact", "office", "phone", "email", "address"] },
  { label: "Feedback", path: "/feedback", keywords: ["feedback", "review", "testimonial"] },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SITE_INDEX.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  // Close search on Escape
  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const goTo = (path: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    navigate(path);
  };

  return (
    <>
      {/* Top Green Strip - Sales number + social icons only */}
      <div style={{ backgroundColor: "#003300" }} className="text-sm">
        <div className="container mx-auto flex items-center justify-between py-2 px-4">
          <div className="overflow-hidden whitespace-nowrap flex-1 max-w-xs">
            <span className="inline-block animate-marquee font-medium" style={{ color: "#FFD700", fontFamily: "Cambria, serif" }}>
              Your trusted partner for solar energy
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+919916912323" className="flex items-center gap-1.5 transition-colors" style={{ color: "#FFD700", fontFamily: "Cambria, serif" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              <span>Sales : +91 9916912323</span>
            </a>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="transition-colors hover:opacity-80"
              style={{ color: "#FFD700" }}
            >
              <Search size={16} />
            </button>
            <div className="flex items-center gap-2">
              <a
                href="https://www.facebook.com/westernsolars/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center rounded-full hover:opacity-80 transition-opacity"
                style={{ width: 22, height: 22, backgroundColor: "#1877F2" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#ffffff"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/westernsolarsystems/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center rounded-md hover:opacity-80 transition-opacity"
                style={{
                  width: 22,
                  height: 22,
                  background:
                    "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/in/westernsolar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center rounded-sm hover:opacity-80 transition-opacity"
                style={{ width: 22, height: 22, backgroundColor: "#0A66C2" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#ffffff"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <Link to="/" className="flex items-center gap-3">
            <img src="/images/wss-logo.png" alt="Western Solar Systems" className="h-14 md:h-16 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" style={{ fontFamily: "Cambria, serif" }}>
            <Link
              to="/"
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 uppercase tracking-wide"
              style={
                location.pathname === "/"
                  ? { backgroundColor: "#FFD700", color: "#000", border: "1px solid #000" }
                  : { color: "#000" }
              }
            >
              Home
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 uppercase tracking-wide flex items-center gap-1.5"
                style={
                  location.pathname === item.path || location.pathname.startsWith(item.path + "/")
                    ? { backgroundColor: "#FFD700", color: "#000", border: "1px solid #000" }
                    : { color: "#000" }
                }
              >
                <item.icon size={14} />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              className="lg:hidden p-2"
              style={{ color: "#000" }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 animate-fade-in">
            <nav className="flex flex-col p-4 gap-1" style={{ fontFamily: "Cambria, serif" }}>
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                style={
                  location.pathname === "/"
                    ? { backgroundColor: "#FFD700", color: "#000", border: "1px solid #000" }
                    : { color: "#000" }
                }
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  style={
                    location.pathname === item.path
                      ? { backgroundColor: "#FFD700", color: "#000", border: "1px solid #000" }
                      : { color: "#000" }
                  }
                >
                  <item.icon size={14} />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />

      {/* Global Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4 animate-fade-in"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl w-full max-w-xl overflow-hidden"
            style={{ fontFamily: "Cambria, serif" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "#003300" }}>
              <Search size={20} style={{ color: "#003300" }} />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, services, pages…"
                className="flex-1 outline-none text-sm"
                style={{ color: "#000" }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchResults[0]) goTo(searchResults[0].path);
                }}
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Close">
                <X size={20} style={{ color: "#003300" }} />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {searchQuery.trim() === "" ? (
                <p className="text-xs text-center py-6 text-gray-500">Type to search the site…</p>
              ) : searchResults.length === 0 ? (
                <p className="text-xs text-center py-6 text-gray-500">No results found.</p>
              ) : (
                <ul>
                  {searchResults.map((r) => (
                    <li key={r.path}>
                      <button
                        onClick={() => goTo(r.path)}
                        className="w-full text-left px-4 py-3 text-sm hover:bg-yellow-50 border-b border-gray-100"
                        style={{ color: "#000" }}
                      >
                        <span className="font-medium">{r.label}</span>
                        <span className="ml-2 text-xs text-gray-500">{r.path}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
