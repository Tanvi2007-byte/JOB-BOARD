import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly"); 
  const navigate = useNavigate(); 

  const plans = [
    {
      name: "Basic",
      monthly: "₹499",
      yearly: "₹4999",
      features: ["Post up to 5 jobs", "Access to 50 resumes", "Basic Support"],
      popular: false,
    },
    {
      name: "Pro",
      monthly: "₹999",
      yearly: "₹9999",
      features: [
        "Post unlimited jobs",
        "Access to 500 resumes",
        "Featured Listings",
        "Priority Support",
      ],
      popular: true, // highlight
    },
    {
      name: "Enterprise",
      monthly: "₹1999",
      yearly: "₹19999",
      features: [
        "Unlimited job posts",
        "Unlimited resume access",
        "Dedicated Account Manager",
        "Advanced Analytics",
      ],
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: "Rohit Sharma",
      role: "HR at TechCorp",
      feedback:
        "The Pro plan helped us hire top talent 2x faster. Amazing support team!",
    },
    {
      name: "Priya Verma",
      role: "Founder at StartupX",
      feedback:
        "Affordable and super easy to use. The best platform for startups.",
    },
  ];

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
      padding: "50px 20px",
      fontFamily: "'Poppins', sans-serif",
      color: "#fff",
      textAlign: "center",
    },
    header: {
      fontSize: "32px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    subheader: {
      fontSize: "16px",
      marginBottom: "40px",
      color: "#ddd",
    },
    toggle: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      marginBottom: "40px",
    },
    toggleBtn: (active) => ({
      padding: "10px 20px",
      borderRadius: "20px",
      border: "none",
      cursor: "pointer",
      fontWeight: "bold",
      background: active ? "#00c6ff" : "#222",
      color: active ? "#fff" : "#aaa",
      transition: "0.3s",
    }),
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      maxWidth: "1100px",
      margin: "0 auto",
    },
    card: {
      background: "#111",
      borderRadius: "20px",
      padding: "30px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    planName: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    price: {
      fontSize: "22px",
      fontWeight: "600",
      marginBottom: "15px",
      color: "#00c6ff",
    },
    features: {
      textAlign: "left",
      marginBottom: "20px",
    },
    feature: {
      marginBottom: "8px",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    button: {
      marginTop: "auto",
      padding: "12px",
      borderRadius: "12px",
      border: "none",
      background: "#00c6ff",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "0.3s",
    },
    popularTag: {
      background: "#ff4081",
      color: "#fff",
      fontSize: "12px",
      fontWeight: "bold",
      padding: "5px 12px",
      borderRadius: "20px",
      position: "absolute",
      top: "15px",
      right: "15px",
    },
    trial: {
      marginTop: "20px",
      fontSize: "14px",
      color: "#ddd",
    },
    testimonials: {
      marginTop: "60px",
    },
    testimonialCard: {
      background: "#222",
      padding: "20px",
      borderRadius: "15px",
      margin: "15px auto",
      maxWidth: "500px",
      color: "#eee",
    },
  };


  const handleGetStarted = (plan) => {
    navigate("/checkout", { state: { selectedPlan: plan } });
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>💼 Choose Your Plan</h1>
      <p style={styles.subheader}>
        Flexible pricing for startups, recruiters, and enterprises
      </p>

      {/* Toggle Switch */}
      <div style={styles.toggle}>
        <button
          onClick={() => setBillingCycle("monthly")}
          style={styles.toggleBtn(billingCycle === "monthly")}
        >
          Monthly
        </button>
        <button
          onClick={() => setBillingCycle("yearly")}
          style={styles.toggleBtn(billingCycle === "yearly")}
        >
          Yearly (Save 20%)
        </button>
      </div>

      {/* Pricing Grid */}
      <div style={styles.grid}>
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            style={{
              ...styles.card,
              position: "relative",
              border: plan.popular ? "2px solid #00c6ff" : "none",
              transform: plan.popular ? "scale(1.05)" : "scale(1)",
            }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {plan.popular && <div style={styles.popularTag}>Most Popular</div>}
            <h2 style={styles.planName}>{plan.name}</h2>
            <h3 style={styles.price}>
              {billingCycle === "monthly"
                ? plan.monthly + " / mo"
                : plan.yearly + " / yr"}
            </h3>

            <div style={styles.features}>
              {plan.features.map((f, i) => (
                <p key={i} style={styles.feature}>
                   {f}
                </p>
              ))}
            </div>

            {/*  Button now navigates */}
            <motion.button
              style={styles.button}
              whileHover={{ backgroundColor: "#6a11cb", scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleGetStarted(plan.name)}
            >
              Get Started
            </motion.button>

            <p style={styles.trial}>🎁 Free 7-day trial included</p>
          </motion.div>
        ))}
      </div>

      {/* Testimonials */}
      <div style={styles.testimonials}>
        <h2>What our customers say</h2>
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            style={styles.testimonialCard}
            whileHover={{ scale: 1.05 }}
          >
            <p>“{t.feedback}”</p>
            <strong>{t.name}</strong> - <em>{t.role}</em>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
