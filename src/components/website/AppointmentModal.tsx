import { X, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { sendToWhatsApp } from "@/lib/whatsapp";
import { useToast } from "@/hooks/use-toast";

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export function AppointmentModal({ open, onClose }: AppointmentModalProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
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
  const isFormValid = () => isValidName(form.name) && isValidPhone(form.phone) && isValidEmail(form.email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;
    sendToWhatsApp({ Name: form.name, Phone: form.phone, Email: form.email, Message: form.message });
    toast({ title: "Thank you!", description: "Your enquiry has been sent successfully." });
    setForm({ name: "", email: "", phone: "", message: "" });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-start">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/30"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, x: -100, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -100, y: 50 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative bg-white shadow-2xl w-full max-w-[520px] m-4 mt-[15%] ml-0 overflow-hidden border border-border"
            style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}
          >
            {/* Green Header Bar - exact clone */}
            <div className="flex items-center justify-between px-3 py-2" style={{ backgroundColor: "#003300" }}>
              <h3 className="text-yellow-300 font-bold text-base flex items-center gap-2">
                <PenSquare size={18} />
                Make an appoinment
              </h3>
              <button
                onClick={onClose}
                className="text-white hover:text-yellow-300 transition-colors text-xl font-bold"
              >
                ×
              </button>
            </div>

            {/* Body - girl image left, form right */}
            <form className="flex" onSubmit={handleSubmit}>
              {/* Left side - girl image */}
              <div className="w-[38%] p-4 flex flex-col items-center justify-center">
                <img
                  src="/images/appointment-girl.png"
                  alt="Customer service"
                  className="w-full max-w-[160px] h-auto"
                />
                <p className="text-xs text-center mt-2 text-gray-700" style={{ fontFamily: "Cambria, serif", fontSize: "13px" }}>
                  For an Enquiries Or Complaints. Fill up the form.
                </p>
              </div>

              {/* Right side - form fields */}
              <div className="w-[62%] p-4 space-y-2">
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-700"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  style={{ fontFamily: "Cambria, serif" }}
                />
                {form.name && getNameError(form.name) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getNameError(form.name)}</p>
                )}
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-700"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{ fontFamily: "Cambria, serif" }}
                />
                {form.email && getEmailError(form.email) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getEmailError(form.email)}</p>
                )}
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-700"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.slice(0, 10) })}
                  required
                  style={{ fontFamily: "Cambria, serif" }}
                />
                {form.phone && getPhoneError(form.phone) && (
                  <p className="text-xs mt-0.5" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                )}
                <textarea
                  placeholder="Message"
                  rows={3}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-700 resize-y"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ fontFamily: "Cambria, serif" }}
                />
                <button
                  type="submit"
                  disabled={!isFormValid()}
                  className="w-full py-2.5 rounded font-bold text-white text-sm uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#003300", fontFamily: "Cambria, serif" }}
                >
                  SUBMIT
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
