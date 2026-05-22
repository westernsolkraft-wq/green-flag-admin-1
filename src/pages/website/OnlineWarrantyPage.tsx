import { ScrollReveal } from "@/components/website/ScrollReveal";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { encodeWarranty, WarrantyRecord, SystemEntry } from "@/lib/warranty";
import { INDIAN_STATES } from "@/lib/indianStates";

const MODELS = ["Ultra-Tuff", "Ultra-Tuff PRO", "Aux Model", "Value-AV", "Ultra Tuff - PRO Extd. Warranty"] as const;
const CAPACITIES = ["100 LPD", "150 LPD", "200 LPD", "250 LPD", "300 LPD", "500 LPD"] as const;

const REGISTERED_PHONES_KEY = "wss_registered_phones";

function getRegisteredPhones(): string[] {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_PHONES_KEY) || "[]");
  } catch {
    return [];
  }
}

function rememberPhone(phone: string) {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(REGISTERED_PHONES_KEY) || "[]");
    if (!list.includes(phone)) {
      list.push(phone);
      localStorage.setItem(REGISTERED_PHONES_KEY, JSON.stringify(list));
    }
  } catch {
    /* ignore */
  }
}

const emptySystem = (): SystemEntry => ({ modelName: "", capacity: "", serialNumber: "" });

export default function OnlineWarrantyPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [confirmChecked, setConfirmChecked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [systems, setSystems] = useState<SystemEntry[]>([emptySystem()]);
  const [form, setForm] = useState<Omit<WarrantyRecord, "quantity" | "systems" | "modelName" | "serialNumber" | "capacity">>({
    customerName: "", phone: "", email: "", address: "", city: "", state: "", pincode: "",
    productType: "Solar Water Heater - ETC",
    invoiceNumber: "", invoiceDate: "",
    dealerName: "", dealerPhone: "",
  });

  // ── Quantity change: grow / shrink systems array, preserve existing data ──
  const handleQuantityChange = (n: number) => {
    setQuantity(n);
    setSystems((prev) => {
      if (n > prev.length) {
        return [...prev, ...Array.from({ length: n - prev.length }, emptySystem)];
      }
      return prev.slice(0, n);
    });
  };

  // ── Update a single system field ──
  const updateSystem = (idx: number, field: keyof SystemEntry, value: string) => {
    setSystems((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = form.phone.trim();
    const registered = getRegisteredPhones();
    if (registered.includes(phone)) {
      toast({
        title: "Duplicate registration",
        description: "This mobile number has already registered warranty.",
        variant: "destructive",
      });
      return;
    }
    rememberPhone(phone);
    const first = systems[0];
    const record: WarrantyRecord = {
      ...form,
      // backward-compat single fields = first system
      modelName: first.modelName,
      capacity: first.capacity,
      serialNumber: first.serialNumber,
      quantity,
      systems,
    };
    const token = encodeWarranty(record);
    navigate(`/warranty-preview?d=${token}`);
  };

  const u = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let val = e.target.value;
    if (field === "phone" || field === "dealerPhone") {
      val = val.slice(0, 10);
    }
    setForm({ ...form, [field]: val });
  };

  const getPhoneError = (phone: string) => {
    if (!phone) return "";
    if (/[^\d]/.test(phone)) return "Only numbers are allowed";
    if (phone.length < 10) return "Please enter exactly 10 digits";
    return "";
  };

  const getNameError = (name: string) => {
    if (!name) return "";
    if (/[^a-zA-Z\s]/.test(name)) {
      return "Only alphabets are allowed";
    }
    if (name.trim().length < 5) {
      return "Minimum 5 alphabet characters required";
    }
    return "";
  };

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidName  = (name: string)  => getNameError(name) === "";
  const isValidPhone = (phone: string) => getPhoneError(phone) === "";
  const isValidInvoice = (val: string) => /^[wW][sS]\/\d+$/.test(val.trim());
  const isValidSerial  = (val: string) => /^WSPL-[a-zA-Z0-9]+-[a-zA-Z0-9]+$/.test(val.trim());

  const isValidPincode = (pin: string) => {
    const p = pin.trim();
    if (!/^\d{6}$/.test(p)) return false;
    if (['000000', '111111', '222222', '333333', '444444', '555555', '666666', '777777', '888888', '999999', '123456', '654321'].includes(p)) return false;
    return true;
  };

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
  const validPincode = form.pincode.trim().length === 0 || isValidPincode(form.pincode);

  const systemsValid = systems.every(
    (s) => s.modelName.length > 0 && s.capacity.length > 0 && isValidSerial(s.serialNumber)
  );

  const isDuplicatePhone = form.phone.trim().length === 10 && getRegisteredPhones().includes(form.phone.trim());

  const isFormValid = () =>
    isValidName(form.customerName) &&
    isValidPhone(form.phone) &&
    !isDuplicatePhone &&
    isValidEmail(form.email) &&
    form.address.trim().length >= 50 &&
    form.city.trim().length > 0 &&
    form.state.trim().length > 0 &&
    form.pincode.trim().length > 0 &&
    sErr === "" &&
    cErr === "" &&
    isValidPincode(form.pincode) &&
    form.productType.length > 0 &&
    systemsValid &&
    isValidInvoice(form.invoiceNumber) &&
    form.invoiceDate.length > 0 &&
    form.dealerName.trim().length > 0 &&
    isValidPhone(form.dealerPhone) &&
    confirmChecked;

  return (
    <div style={{ fontFamily: "Cambria, 'Times New Roman', serif" }}>
      <section className="relative overflow-hidden">
        <img src="/images/Warranty Reg-2.jpg" alt="Warranty Registration" className="w-full h-auto block" />
      </section>

      {/* Info */}
      <section className="py-12" style={{ backgroundColor: "#f9f9f9" }}>
        <div className="readable-container px-4">
          <ScrollReveal>
            <div className="text-center mb-8">
              <h2 className="font-bold text-2xl md:text-3xl mb-3" style={{ color: "#000" }}>Product Warranty Registration</h2>
              <p>
                Register your Western Solar product for warranty coverage. Please fill in all the details accurately.
                After submitting you will be able to preview, download your digital warranty card and submit via WhatsApp.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Warranty Form */}
      <section className="py-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <form className="p-8 rounded-xl border space-y-4" style={{ borderColor: "#003300", backgroundColor: "#fafafa" }} onSubmit={handleSubmit}>

              {/* ── CUSTOMER DETAILS ── */}
              <h3 className="font-bold text-lg border-b pb-2" style={{ color: "#000", borderColor: "#003300" }}>Customer Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Customer Name *</label>
                  <input
                    type="text" required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.customerName} onChange={u("customerName")}
                    pattern="[a-zA-Z\s]+" minLength={5}
                    title="Only alphabets and spaces allowed (minimum 5 characters)"
                    placeholder="Enter full name"
                  />
                  {form.customerName.length > 0 && getNameError(form.customerName) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getNameError(form.customerName)}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Phone Number *</label>
                  <input type="tel" required pattern="[0-9]{10}" inputMode="numeric" className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.phone} onChange={u("phone")} title="Please enter exactly 10 digits" maxLength={10} />
                  {form.phone.length > 0 && getPhoneError(form.phone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.phone)}</p>
                  )}
                  {isDuplicatePhone && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>This mobile number is already registered.</p>
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Email *</label>
                <input
                  type="email" required
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                  value={form.email} onChange={u("email")}
                  placeholder="Enter email address"
                  title="Please enter a valid email address"
                />
                {form.email.length > 0 && !isValidEmail(form.email) && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>Please enter a valid email address</p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium" style={{ color: "#000" }}>Site Address * <span className="font-normal text-xs" style={{ color: form.address.trim().length >= 50 ? "#003300" : "#888" }}>({form.address.trim().length}/50 characters minimum)</span></label>
                <textarea
                  required rows={4}
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Enter full site address including landmark, street, area... (minimum 50 characters)"
                />
                {form.address.length > 0 && form.address.trim().length < 50 && (
                  <p className="text-xs mt-1" style={{ color: "#c00" }}>Address must be at least 50 characters ({50 - form.address.trim().length} more needed)</p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>City *</label>
                  <input type="text" required className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.city} onChange={u("city")} />
                  {cErr && <p className="text-xs mt-1" style={{ color: "#c00" }}>{cErr}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>State *</label>
                  <input type="text" required className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.state} onChange={u("state")} />
                  {sErr && <p className="text-xs mt-1" style={{ color: "#c00" }}>{sErr}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Pincode *</label>
                  <input type="text" required className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.pincode} onChange={u("pincode")} />
                  {form.pincode.trim().length > 0 && !isValidPincode(form.pincode) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>Enter valid 6-digit PIN Code</p>
                  )}
                </div>
              </div>

              {/* ── PRODUCT DETAILS ── */}
              <h3 className="font-bold text-lg border-b pb-2 pt-4" style={{ color: "#000", borderColor: "#003300" }}>Product Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Product Type *</label>
                  <select required className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white" value={form.productType} onChange={u("productType")}>
                    <option>Solar Water Heater - ETC</option>
                    <option>Solar Water Heater - FPC</option>
                    <option>Solar Heat Pump</option>
                    <option>Hybrid System</option>
                  </select>
                </div>

                {/* ── QUANTITY ── */}
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Quantity (No. of Systems Purchased) *</label>
                  <select
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(Number(e.target.value))}
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* ── DYNAMIC SYSTEM BLOCKS ── */}
              <div className="space-y-4 pt-2">
                {systems.map((sys, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-4 space-y-3"
                    style={{
                      borderColor: "#003300",
                      backgroundColor: "#f0f7f0",
                      animation: "fadeInDown 0.25s ease",
                    }}
                  >
                    <p className="font-bold text-sm" style={{ color: "#003300" }}>
                      System {idx + 1}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium" style={{ color: "#000" }}>Model Name *</label>
                        <select
                          required
                          className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                          value={sys.modelName}
                          onChange={(e) => updateSystem(idx, "modelName", e.target.value)}
                        >
                          <option value="">-- Select Model --</option>
                          {MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
                        </select>
                        {sys.modelName === "" && (
                          <p className="text-xs mt-1" style={{ color: "#c00" }}>Model is required</p>
                        )}
                      </div>
                      <div>
                        <label className="text-sm font-medium" style={{ color: "#000" }}>Capacity (LPD) *</label>
                        <select
                          required
                          className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                          value={sys.capacity}
                          onChange={(e) => updateSystem(idx, "capacity", e.target.value)}
                        >
                          <option value="">-- Select Capacity --</option>
                          {CAPACITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {sys.capacity === "" && (
                          <p className="text-xs mt-1" style={{ color: "#c00" }}>Capacity is required</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium" style={{ color: "#000" }}>Serial Number *</label>
                      <input
                        type="text" required
                        className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                        value={sys.serialNumber}
                        onChange={(e) => updateSystem(idx, "serialNumber", e.target.value)}
                        placeholder="Enter serial number"
                        title="Enter serial number as per invoice (e.g. XXXX-XXXX-123456)"
                      />
                      {sys.serialNumber.length > 0 && !isValidSerial(sys.serialNumber) && (
                        <p className="text-xs mt-1" style={{ color: "#c00" }}>Format: XXXX-XXXX-123456 (as on invoice)</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Inline CSS for block animation */}
              <style>{`
                @keyframes fadeInDown {
                  from { opacity: 0; transform: translateY(-8px); }
                  to   { opacity: 1; transform: translateY(0); }
                }
              `}</style>

              {/* ── INVOICE ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Invoice Number *</label>
                  <input
                    type="text" required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm"
                    value={form.invoiceNumber} onChange={u("invoiceNumber")}
                    placeholder="e.g. ABCD/1234"
                    title="Enter invoice number like ABCD/1234"
                  />
                  {form.invoiceNumber.length > 0 && !isValidInvoice(form.invoiceNumber) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>Enter invoice number like ABCD/1234</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Invoice Date *</label>
                  <input type="date" required className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.invoiceDate} onChange={u("invoiceDate")} />
                </div>
              </div>

              {/* ── DEALER DETAILS ── */}
              <h3 className="font-bold text-lg border-b pb-2 pt-4" style={{ color: "#000", borderColor: "#003300" }}>Dealer Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Dealer Name *</label>
                  <select
                    required
                    className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm bg-white"
                    value={form.dealerName}
                    onChange={(e) => setForm({ ...form, dealerName: e.target.value })}
                  >
                    <option value="">-- Select Dealer --</option>
                    <option value="WESTERN SOLAR SYSTEMS">WESTERN SOLAR SYSTEMS</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ color: "#000" }}>Dealer Phone *</label>
                  <input type="tel" required pattern="[0-9]{10}" inputMode="numeric" className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm" value={form.dealerPhone} onChange={u("dealerPhone")} title="Please enter exactly 10 digits" maxLength={10} />
                  {form.dealerPhone.length > 0 && getPhoneError(form.dealerPhone) && (
                    <p className="text-xs mt-1" style={{ color: "#c00" }}>{getPhoneError(form.dealerPhone)}</p>
                  )}
                </div>
              </div>


              <div className="rounded-lg border p-3 text-xs" style={{ borderColor: "#c00", backgroundColor: "#fff8f8", color: "#700" }}>
                <strong>⚠ Caution:</strong> All details mentioned above must match exactly with the details in your Invoice Copy. Any discrepancy found will render this warranty <strong>void without prior intimation</strong>.
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={confirmChecked}
                  onChange={(e) => setConfirmChecked(e.target.checked)}
                  className="mt-0.5 shrink-0"
                  style={{ width: 16, height: 16, cursor: "pointer", accentColor: "#003300" }}
                />
                <span className="text-sm" style={{ color: "#003300", lineHeight: 1.5 }}>
                  We affirm that all the details mentioned above are true and correct and we abide to all the terms &amp; conditions mentioned in this warranty card.
                </span>
              </label>

              <button
                type="submit"
                disabled={!isFormValid()}
                className="w-full py-4 rounded-full font-bold text-base md:text-lg uppercase tracking-wider transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ 
                  backgroundColor: "#003300", 
                  color: "#fff", 
                  border: "3px solid #FFD700",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.1)",
                  textShadow: "0 1px 2px rgba(0, 0, 0, 0.5)"
                }}
              >
                {/* Glossy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50"></div>
                
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-[#FFD700]/0 group-hover:bg-[#FFD700]/5 transition-colors duration-300"></div>
                
                <span className="relative z-10">REGISTER WARRANTY</span>
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
