import React, { CSSProperties } from "react";

export default function PaymentPending() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Website Temporarily Disabled</h1>
        <p style={styles.message}>
          This website has been temporarily disabled due to non-payment of
          development charges.
        </p>
        <p style={styles.message}>
          If you are the website owner, please contact the developer to resolve
          this issue.
        </p>
        <p style={styles.contact}>
          📧 Contact: your-email@example.com <br />
          📞 Phone: +91-XXXXXXXXXX
        </p>
        <p style={styles.footer}>
          Thank you for your cooperation.
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "40px 30px",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center" as const,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: { color: "#d32f2f", marginBottom: "20px" },
  message: { fontSize: "16px", color: "#333333", marginBottom: "15px", lineHeight: "1.6" },
  contact: { fontSize: "15px", color: "#1976d2", marginTop: "20px", marginBottom: "20px" },
  footer: { fontSize: "14px", color: "#666666" },
};
