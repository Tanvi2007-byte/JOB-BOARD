import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "../supabaseClient"; // ✅ make sure this file is created

const JobApplication = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const job = location.state?.job || {
    title: "Software Engineer",
    company: "Default Company",
    location: "Remote",
    type: "Full-time",
    salary: "Not specified",
  };

  const [form, setForm] = useState({ full_name: "", email: "", cover_letter: "" });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (e) => setFile(e.target.files?.[0] || null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      let resume_url = null;

      // ✅ Step 1: Upload file if provided
      if (file) {
        const ext = file.name.split(".").pop();
        const filename = `${crypto.randomUUID()}.${ext}`;
        const { data: uploadData, error: uploadError } = await supabase
          .storage
          .from("resumes")
          .upload(filename, file, { upsert: false });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase
          .storage
          .from("resumes")
          .getPublicUrl(uploadData.path);

        resume_url = publicUrlData.publicUrl;
      }

      // ✅ Step 2: Insert into applications table
      const { error: insertError } = await supabase
        .from("applications")
        .insert({
          job_id: job.id ?? null,
          job_title: job.title,
          company: job.company,
          full_name: form.full_name,
          email: form.email,
          cover_letter: form.cover_letter,
          resume_url,
        });

      if (insertError) throw insertError;

      setMessage("✅ Application submitted successfully!");
      setForm({ full_name: "", email: "", cover_letter: "" });
      setFile(null);

      setTimeout(() => navigate("/jobs"), 1500);
    } catch (err) {
      setMessage(`❌ Failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Style system (unchanged)
  const styles = {
    page: {
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #1f1c2c, #928dab)",
      backgroundColor: "#1f1c2c",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px",
      fontFamily: "'Poppins', sans-serif",
      color: "#fff",
    },
    card: {
      background: "rgba(0,0,0,0.85)",
      padding: "30px",
      borderRadius: "20px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
      width: "100%",
      maxWidth: "500px",
    },
    header: { fontSize: "24px", fontWeight: "bold", marginBottom: "15px" },
    label: { marginBottom: "8px", display: "block", fontSize: "14px" },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      marginBottom: "15px",
      fontSize: "14px",
      color: "#000",
    },
    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(90deg, #2575fc, #6a11cb)",
      color: "#fff",
      fontWeight: "bold",
      fontSize: "16px",
      cursor: "pointer",
      marginTop: "10px",
    },
    info: { marginBottom: "8px", fontSize: "14px", color: "#ccc" },
    msg: { marginTop: "10px", fontSize: "14px", textAlign: "center" },
  };

  return (
    <div style={styles.page}>
      <motion.div
        style={styles.card}
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        <motion.h1
          style={styles.header}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Apply for {job.title}
        </motion.h1>

        <motion.p style={styles.info} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          Company: {job.company}
        </motion.p>
        <motion.p style={styles.info} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          Location: {job.location}
        </motion.p>
        <motion.p style={styles.info} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          Type: {job.type} | Salary: {job.salary}
        </motion.p>

        {/* Form */}
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <motion.input
            type="text"
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            style={styles.input}
            whileFocus={{ scale: 1.02 }}
          />
          <motion.input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            style={styles.input}
            whileFocus={{ scale: 1.02 }}
          />
          <motion.textarea
            name="cover_letter"
            value={form.cover_letter}
            onChange={handleChange}
            placeholder="Cover Letter"
            rows="4"
            style={styles.input}
            whileFocus={{ scale: 1.02 }}
          />
          <motion.input
            type="file"
            onChange={handleFile}
            style={{ ...styles.input, background: "#fff" }}
            whileHover={{ scale: 1.01 }}
          />

          <motion.button
            type="submit"
            style={styles.button}
            disabled={submitting}
            whileHover={{ scale: 1.05, backgroundColor: "#1f1c2c" }}
            whileTap={{ scale: 0.95 }}
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </motion.button>
        </motion.form>

        {message && <p style={styles.msg}>{message}</p>}
      </motion.div>
    </div>
  );
};

export default JobApplication;
