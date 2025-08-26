import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TalentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const talent = location.state?.talent;

  if (!talent) {
    return (
      <div style={{ color: "#fff", padding: "50px" }}>
        <h2>No Talent Selected</h2>
        <button onClick={() => navigate("/talent")}>Back</button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        fontFamily: "'Poppins', sans-serif",
        color: "#fff",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "#111",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.5)",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <img
          src={talent.photo}
          alt="profile"
          style={{ width: "100px", borderRadius: "50%", marginBottom: "15px" }}
        />
        <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>{talent.name}</h2>
        <p> {talent.location}</p>
        <p>Experience: {talent.experience}</p>
        <p style={{ margin: "15px 0", color: "#ddd" }}>{talent.bio}</p>
        <p> {talent.email}</p>

        <button
          onClick={() => navigate("/talent")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            background: "#00c6ff",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ⬅ Back
        </button>
      </motion.div>
    </div>
  );
};

export default TalentDetails;
