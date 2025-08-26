import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";
import { useAuth } from "../context/AuthContext";

function Home() {
  const jobs = [
    { title: "Frontend Developer", company: "Google", salary: "₹8–12 LPA", posted: "2h ago" },
    { title: "UI/UX Designer", company: "Adobe", salary: "₹6–10 LPA", posted: "5h ago" },
    { title: "Backend Engineer", company: "Amazon", salary: "₹10–15 LPA", posted: "8h ago" },
    { title: "Product Manager", company: "Microsoft", salary: "₹12–18 LPA", posted: "1d ago" },
  ];

  return (
    <div 
      style={{ 
        fontFamily: "sans-serif", 
        minHeight: "100vh",
        backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        paddingBottom: "3rem"
      }}
    >
      {/* Overlay for readability */}
      <div style={{ backgroundColor: "rgba(255,255,255,0.85)", minHeight: "100vh" }}>
        
        {/* Navbar */}
        <motion.nav 
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 2rem",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            position: "sticky",
            top: 0,
            zIndex: 50
          }}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <motion.h1 whileHover={{ scale: 1.1, rotate: -3 }} style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#111" }}>
            HireHub
          </motion.h1>

          <ul style={{ display: "flex", gap: "1.5rem", listStyle: "none", margin: 0, padding: 0 }}>
            {["Jobs","Companies","Talent","Pricing","Advice"].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ scale: 1.1, y: -3 }}
                transition={{ type: "spring", stiffness: 200 }}
                style={{ fontSize: "1rem" }}
              >
                <Link to={`/${item.toLowerCase()}`} style={{ textDecoration: "none", color: "#333" }}>
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <motion.div whileHover={{ scale: 1.1 }}>
              <Link to="/Login" style={{ padding: "0.5rem 1rem", border: "1px solid #333", borderRadius: "8px", textDecoration: "none", color: "#333" }}>
                Log in
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }}>
              <Link to="/post-job" style={{ padding: "0.5rem 1rem", background: "#2563eb", color: "#fff", borderRadius: "8px", textDecoration: "none" }}>
                Post a job
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }}>
              <Link to="/signup" style={{ padding: "0.5rem 1rem", background: "#16a34a", color: "#fff", borderRadius: "8px", textDecoration: "none" }}>
                Sign up
              </Link>
            </motion.div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4rem 2rem", gap: "2rem" }}>
          {/* Left */}
          <motion.div 
            style={{ flex: 1 }}
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h2 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
              The job board you’ll <span style={{ color: "#2563eb" }}>actually enjoy</span> using 
            </motion.h2>
            <motion.p style={{ fontSize: "1.2rem", color: "#444", marginBottom: "2rem" }}>
              Explore jobs from top companies, find your dream role, and connect
              with employers faster than ever.
            </motion.p>

            <div style={{ display: "flex", gap: "1rem" }}>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/talent" style={{ padding: "0.8rem 1.5rem", background: "#2563eb", color: "#fff", borderRadius: "8px", textDecoration: "none" }}>
                  Hire Talent
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/jobs" style={{ padding: "0.8rem 1.5rem", background: "#16a34a", color: "#fff", borderRadius: "8px", textDecoration: "none" }}>
                  Find a Job
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div 
            style={{ flex: 1, background: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem", fontWeight: "600" }}>Recent Jobs</h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              {jobs.map((job, i) => (
                <motion.li 
                  key={i} 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  style={{ background: "#f1f5f9", padding: "1rem", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <p style={{ fontWeight: "600", fontSize: "1.1rem" }}>{job.title}</p>
                    <p style={{ color: "#555", fontSize: "0.9rem" }}>
                      {job.company} • {job.salary}
                    </p>
                  </div>
                  <span style={{ fontSize: "0.85rem", color: "#666" }}>{job.posted}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

export default Home;

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/signin" replace />;
  return children;
}
