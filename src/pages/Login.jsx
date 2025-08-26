import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Supabase login
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      alert("Login successful!");

      // Redirect to homepage (or profile/dashboard)
      navigate("/");

    } catch (err) {
      alert(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const neonBoxStyle = {
    position: "relative",
    width: "300px",
    height: "60px",
    backgroundColor: "#111",
    borderRadius: "15px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "18px",
    boxShadow: "0 0 10px #ff0080, 0 0 20px #00fff0, 0 0 30px #ff0080",
    overflow: "hidden",
  };

  const inputStyle = {
    width: "80%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  };

  const buttonStyle = {
    width: "50%",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#ff0080",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 10px #ff0080, 0 0 20px #ff0080",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#000",
        fontFamily: "'Poppins', sans-serif",
        flexDirection: "column",
      }}
    >
      <motion.div
        style={neonBoxStyle}
        onClick={() => setOpen(!open)}
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        LOGIN
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: "20px",
              width: "300px",
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <input
              style={inputStyle}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              style={inputStyle}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" style={buttonStyle} disabled={loading}>
              {loading ? "Logging in..." : "Submit"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
