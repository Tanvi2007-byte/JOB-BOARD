import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Job = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  // Sample jobs data
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Tech Corp", type: "Remote", location: "India", salary: "$60k" },
    { id: 2, title: "Backend Engineer", company: "Code Labs", type: "Onsite", location: "USA", salary: "$80k" },
    { id: 3, title: "UI/UX Designer", company: "Pixel Studio", type: "Remote", location: "UK", salary: "$55k" },
    { id: 4, title: "Data Scientist", company: "AI Hub", type: "Hybrid", location: "Canada", salary: "$90k" },
  ];

  // Filtered jobs
  const filteredJobs = jobs.filter(
    (job) =>
      (filter === "All" || job.type === filter) &&
      job.title.toLowerCase().includes(search.toLowerCase())
  );

  // Styles
  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1f1c2c, #928dab)",
      padding: "40px 20px",
      fontFamily: "'Poppins', sans-serif",
      color: "#fff",
      display: "flex",
      justifyContent: "center",
    },
    container: {
      width: "100%",
      maxWidth: "1100px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    header: {
      marginBottom: "30px",
      fontSize: "38px",
      fontWeight: "bold",
      textAlign: "center",
    },
    controls: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "15px",
      marginBottom: "40px",
      flexWrap: "wrap",
      width: "100%",
    },
    search: {
      flex: 1,
      minWidth: "250px",
      maxWidth: "400px",
      padding: "12px 15px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      fontSize: "16px",
    },
    select: {
      padding: "12px 15px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
    jobGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gap: "25px",
      width: "100%",
    },
    card: {
      background: "#222",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
    },
    title: { fontSize: "20px", fontWeight: "bold", marginBottom: "10px", color: "#fff" },
    company: { fontSize: "16px", marginBottom: "8px", color: "#bbb" },
    info: { fontSize: "14px", marginBottom: "6px", color: "#ddd" },
    button: {
      marginTop: "12px",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "#2575fc",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "15px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.header}> Job Board</h1>

        {/* Search + Filter */}
        <div style={styles.controls}>
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={styles.select}>
            <option value="All">All</option>
            <option value="Remote">Remote</option>
            <option value="Onsite">Onsite</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        {/* Job Listings */}
        <div style={styles.jobGrid}>
          {filteredJobs.map((job) => (
            <motion.div
              key={job.id}
              style={styles.card}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h2 style={styles.title}>{job.title}</h2>
              <p style={styles.company}>{job.company}</p>
              <p style={styles.info}> {job.location}</p>
              <p style={styles.info}> {job.type}</p>
              <p style={styles.info}> {job.salary}</p>
              <motion.button
                style={styles.button}
                whileHover={{ backgroundColor: "#6a11cb", scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/apply", { state: { job } })}
              >
                Apply Now
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Job;
