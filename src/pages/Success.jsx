import React from "react";
import { motion } from "framer-motion";

const SuccessPayment = () => {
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
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          background: "#111",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          maxWidth: "500px",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
           Payment Successful!
        </h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Thank you for purchasing the plan.
        </p>

        <a
          href="/"
          style={{
            display: "inline-block",
            background: "linear-gradient(to right, #2563eb, #06b6d4)",
            padding: "12px 24px",
            borderRadius: "10px",
            fontWeight: "bold",
            color: "#fff",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(to right, #1d4ed8, #0891b2)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(to right, #2563eb, #06b6d4)")
          }
        >
          Go to Home
        </a>
      </motion.div>
    </div>
  );
};

export default SuccessPayment;
