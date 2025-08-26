import React from "react";
import { useLocation } from "react-router-dom";

const Following = () => {
  const location = useLocation();
  const company = location.state?.company;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "#111",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          textAlign: "center",
        }}
      >
        <h1>🎉 You are now following {company?.name}!</h1>
        <p>Stay tuned for updates from this company 🚀</p>
        <a
          href="/companies"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 24px",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Back to Companies
        </a>
      </div>
    </div>
  );
};

export default Following;
