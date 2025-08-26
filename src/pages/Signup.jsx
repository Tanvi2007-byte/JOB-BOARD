import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Supabase sign up
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } },
      });

      if (error) throw error;

      // ✅ Insert into profiles table
      await supabase.from("profiles").insert([{ username, email }]);

      alert("Signup successful! Please verify your email before logging in.");

      // 👉 Redirect user after signup (choose one)
      navigate("/login"); // redirect to login page
      // navigate("/profile"); // OR redirect straight to profile if you allow auto-login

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
        whileHover={{ scale: 1.1, rotate: 1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        SIGN UP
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
            <motion.input
              style={inputStyle}
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              whileFocus={{ scale: 1.05, boxShadow: "0 0 10px #00fff0" }}
            />
            <motion.input
              style={inputStyle}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              whileFocus={{ scale: 1.05, boxShadow: "0 0 10px #00fff0" }}
            />
            <motion.input
              style={inputStyle}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              whileFocus={{ scale: 1.05, boxShadow: "0 0 10px #00fff0" }}
            />

            <motion.button
              type="submit"
              style={buttonStyle}
              disabled={loading}
              whileHover={{ scale: 1.1, boxShadow: "0 0 20px #ff0080" }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Signup;
