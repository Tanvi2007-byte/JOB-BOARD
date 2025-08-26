import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedPlan =
    location.state?.selectedPlan ||
    new URLSearchParams(location.search).get("plan") ||
    "Not Selected";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    card: "",
  });

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
      padding: "50px 20px",
      fontFamily: "'Poppins', sans-serif",
      color: "#fff",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      background: "#111",
      borderRadius: "20px",
      padding: "40px",
      boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
      width: "100%",
      maxWidth: "500px",
      textAlign: "center",
    },
    header: {
      fontSize: "28px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    subheader: {
      fontSize: "16px",
      marginBottom: "30px",
      color: "#bbb",
    },
    input: {
      width: "100%",
      padding: "14px",
      marginBottom: "18px",
      borderRadius: "12px",
      border: "1px solid #333",
      background: "#1a1a1a",
      color: "#fff",
      fontSize: "14px",
      outline: "none",
      transition: "0.3s",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "12px",
      border: "none",
      background: "linear-gradient(90deg, #00c6ff, #004e92)",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "16px",
      marginTop: "10px",
      transition: "0.3s",
    },
    planBox: {
      background: "#222",
      padding: "15px",
      borderRadius: "12px",
      marginBottom: "25px",
      fontSize: "14px",
      color: "#eee",
    },
    secure: {
      fontSize: "12px",
      color: "#aaa",
      marginTop: "15px",
    },
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    //  Simple validation
    if (!formData.name || !formData.email || !formData.card) {
      alert(" Please fill in all fields before proceeding.");
      return;
    }

    // Pass selected plan to success page
    navigate("/success", { state: { selectedPlan } });
  };

  return (
    <div style={styles.page}>
      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Title */}
        <h1 style={styles.header}> Checkout</h1>
        <p style={styles.subheader}>Complete your payment securely</p>

        {/* Selected Plan Box */}
        <motion.div
          style={styles.planBox}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <strong>Selected Plan:</strong> {selectedPlan}
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <motion.input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
            whileFocus={{ borderColor: "#00c6ff", scale: 1.02 }}
          />
          <motion.input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            whileFocus={{ borderColor: "#00c6ff", scale: 1.02 }}
          />
          <motion.input
            type="text"
            name="card"
            placeholder="Card Number"
            value={formData.card}
            onChange={handleChange}
            style={styles.input}
            whileFocus={{ borderColor: "#00c6ff", scale: 1.02 }}
          />

          <motion.button
            type="submit"
            style={styles.button}
            whileHover={{ scale: 1.05, boxShadow: "0 0 15px #00c6ff" }}
            whileTap={{ scale: 0.95 }}
          >
            Pay Now
          </motion.button>
        </form>

        {/* Security Note */}
        <p style={styles.secure}>All transactions are secured with SSL</p>
      </motion.div>
    </div>
  );
};

export default Checkout;
