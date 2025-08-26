import React, { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../supabaseClient"; 

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase
      .from("jobs")
      .insert([
        {
          title: title,
          description: description,
          location: location,
          created_at: new Date(),
        },
      ]);

    setLoading(false);

    if (error) {
      alert(" Error posting job: " + error.message);
    } else {
      alert(" Job Posted Successfully!");
      setTitle("");
      setDescription("");
      setLocation("");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)", // 🌈 same gradient as Companies page
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          background: "#111",
          padding: "2.5rem",
          borderRadius: "20px",
          width: "400px",
          maxWidth: "90%",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.4)",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <h2 style={{ marginBottom: "1.5rem", color: "#00c6ff" }}>
           Post a New Job
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "90%",
              padding: "12px 15px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
              textAlign: "center",
            }}
            required
          />

          <textarea
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              width: "90%",
              minHeight: "120px",
              padding: "12px 15px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
              resize: "none",
              textAlign: "center",
            }}
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{
              width: "90%",
              padding: "12px 15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
              textAlign: "center",
            }}
            required
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            style={{
              width: "90%",
              padding: "12px",
              borderRadius: "12px",
              border: "none",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              background: "linear-gradient(135deg, #2575fc, #00c6ff)",
              color: "#fff",
              boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "⏳ Posting..." : "Post Job"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default PostJob;
