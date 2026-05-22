import React from "react";
import { SystemEntry, formatDate } from "@/lib/warranty";

interface WarrantyCertificateProps {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  productType: string;
  /** primary / first-system model name — used in title */
  modelName: string;
  capacity: string;
  serialNumber: string;
  invoiceNumber: string;
  invoiceDate: string;
  dealerName: string;
  dealerPhone: string;
  /** total number of systems purchased */
  quantity?: number;
  /** per-system details; falls back to single-system when absent (backward compat) */
  systems?: SystemEntry[];
  cardRef?: React.RefObject<HTMLDivElement | null>;
}

const WarrantyCertificate: React.FC<WarrantyCertificateProps> = ({
  customerName,
  phone,
  email,
  address,
  city,
  state,
  pincode,
  productType,
  modelName,
  capacity,
  serialNumber,
  invoiceNumber,
  invoiceDate,
  dealerName,
  dealerPhone,
  quantity,
  systems,
  cardRef,
}) => {
  // Normalise systems data
  const resolvedSystems: SystemEntry[] =
    systems && systems.length > 0
      ? systems
      : [{ modelName, capacity, serialNumber }];

  const resolvedQty = quantity ?? resolvedSystems.length;

  // Aggregate multi-quantity data with slashes
  const allModels = Array.from(new Set(resolvedSystems.map(s => s.modelName))).join(" / ");
  const allCapacities = resolvedSystems.map(s => s.capacity).join(" / ");
  const allSerials = resolvedSystems.map(s => s.serialNumber).join(" / ");
  
  // Display model for title (First model or aggregated)
  const displayModelTitle = resolvedSystems[0]?.modelName?.toUpperCase() ?? "";

  const cleanAddress = address
    ? address.replace(/\(MIN\s+\d+\s+CHARACTER[^)]*\)/gi, "").trim()
    : "";

  return (
    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "40px 0",
      }}
    >
      <div
        ref={cardRef}
        style={{
          background: "#fff",
          width: 680,
          margin: "0 auto",
          padding: "22px 32px 0 32px",
          boxShadow: "0 0 10px rgba(0,0,0,0.15)",
          fontFamily: "Cambria, 'Times New Roman', serif",
          position: "relative",
          boxSizing: "border-box",
          lineHeight: 1.5,
          color: "#000",
          fontSize: 14,
          backgroundImage: "url('/images/wss-logo.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "580px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER LOGOS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <img
            src="/images/wss-logo.png"
            alt="Western Solar Systems"
            style={{ height: 60 }}
          />
          <img
            src="/images/bg-1_enhanced.jpg"
            alt="Western Solar"
            style={{ height: 42, objectFit: "contain" }}
          />
        </div>

        {/* TITLES */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#006600" }}>
            ONLINE WARRANTY REGISTRATION – ETC SOLAR WATER HEATER
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#006600", marginTop: 6, textDecoration: "underline" }}>
            WARRANTY CERTIFICATE
          </div>
        </div>

        {/* INTRO TEXT */}
        <div
          style={{
            textAlign: "center",
            margin: "15px 0 25px 0",
            fontSize: 15,
            color: "#2E4E79",
            padding: "0 10px"
          }}
        >
          This is to certify that <b>{customerName}</b> has successfully registered for the warranty certificate, and the details are as follows:
        </div>

        <div style={{ border: "1.5px solid #000" }}>
          {/* CUSTOMER DETAILS */}
          <Section title="CUSTOMER DETAILS" data={[
            ["Customer Name", customerName],
            ["Site Address", `${cleanAddress}`],
            ["City / State / PIN", `${city}, ${state} - ${pincode}`],
            ["Registered Contact No", phone],
            ["Registered Email ID", email],
          ]} isFirst />

          {/* PRODUCT DETAILS */}
          <Section title="PRODUCT DETAILS" data={[
            ["Product Type", "ETC – Solar Water Heater"],
            ["Quantity", `${resolvedQty} Sets`],
            ["Model Name", allModels.toUpperCase()],
            ["Capacity", allCapacities],
            ["Serial Number", allSerials],
            ["Invoice Number", invoiceNumber],
            ["Invoice Date", formatDate(invoiceDate)],
          ]} />

          {/* PURCHASE DETAILS */}
          <Section title="PURCHASE DETAILS" data={[
            ["Dealer Name", dealerName],
            ["Contact No:", `${dealerPhone}`],
          ]} />
        </div>

        {/* Spacer */}
        <div style={{ flex: 1, minHeight: 40 }} />

        {/* FOOTER BAR */}
        <div
          style={{
            display: "flex",
            height: 30,
            color: "#fff",
            flexShrink: 0,
            fontSize: 12,
            fontWeight: 600
          }}
        >
          <div style={{
            width: "70%",
            background: "#2C5F66",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            borderRight: "2px solid #fff",
            padding: "0 10px"
          }}>
            <span>westernsolarsystems@gmail.com</span>
            <span>www.westernsolarsystems.com</span>
          </div>

          <div style={{
            width: "30%",
            background: "#E68A3F",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}>
            Call: 0831-421-1109
          </div>
        </div>

        {/* FOOTER ADDRESS */}
        <div
          style={{
            padding: "10px 0 15px",
            textAlign: "center",
            fontSize: 13,
            fontWeight: 700,
            color: "#000",
            flexShrink: 0,
          }}
        >
          <div>
            Head office: CTS 3368/1, College Road, OPP RLS College, Belgaum - 590002, Karnataka, India
          </div>
          <div style={{ marginTop: 4 }}>
            GST No 29AAXPV2670E1ZZ
          </div>
        </div>

      </div>
    </div>
  );
};

const Section = ({ title, data, isFirst = false }: { title: string; data: [string, string][]; isFirst?: boolean }) => (
  <>
    <div style={{
      textAlign: "center",
      borderTop: isFirst ? "none" : "1.5px solid #000",
      borderBottom: "1.5px solid #000",
      fontWeight: 700,
      color: "#2E4E79",
      fontSize: 14,
      padding: "4px 0",
      backgroundColor: "#fcfcfc"
    }}>
      {title}
    </div>

    <div>
      {data.map(([k, v], i) => (
        <div key={i} style={{ 
          display: "flex", 
          borderBottom: (i === data.length - 1 && title === "PURCHASE DETAILS") ? "none" : (i === data.length - 1 ? "none" : "1.5px solid #000"),
          minHeight: "35px"
        }}>
          <div style={{
            width: "35%",
            borderRight: "1.5px solid #000",
            display: "flex",
            alignItems: "center",
            padding: "6px 12px",
            color: "#2E4E79",
            fontSize: 14,
            fontWeight: 700,
          }}>
            {k}
          </div>
          <div style={{
            width: "65%",
            display: "flex",
            alignItems: "center",
            padding: "6px 12px",
            color: "#2E4E79",
            fontSize: 14,
            fontWeight: 500,
            wordBreak: "break-word",
            overflowWrap: "anywhere",
            whiteSpace: "normal",
            lineHeight: "1.4"
          }}>
            {v}
          </div>
        </div>
      ))}
    </div>
  </>
);

export default WarrantyCertificate;