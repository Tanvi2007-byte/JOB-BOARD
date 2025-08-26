import React from "react";
import { useLocation } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const selectedPlan = location.state?.selectedPlan || "Not Selected";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        textAlign: "center",
      }}
    >
      <div
        style={{
          background: "#111",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
        }}
      >
        <h1> Processing Payment</h1>
        <p>Your <b>{selectedPlan}</b> plan is being processed...</p>
      </div>
    </div>
  );
};

export default Payment;
