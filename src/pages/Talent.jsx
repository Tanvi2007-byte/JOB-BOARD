import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Talent = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  // Sample talent data with profile photos
  const talents = [
    {
      id: 1,
      name: "Aarav Sharma",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
      skills: ["React", "Node.js", "MongoDB"],
      location: "India",
      experience: "3 yrs",
      bio: "Full-stack developer passionate about MERN stack and scalable apps.",
      email: "aarav@example.com",
    },
    {
      id: 2,
      name: "Sophia Lee",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
      skills: ["UI/UX", "Figma", "Adobe XD"],
      location: "USA",
      experience: "5 yrs",
      bio: "Creative UI/UX designer with expertise in modern design tools.",
      email: "sophia@example.com",
    },
    {
      id: 3,
      name: "Michael Johnson",
      photo: "https://randomuser.me/api/portraits/men/65.jpg",
      skills: ["Python", "AI/ML", "TensorFlow"],
      location: "Canada",
      experience: "4 yrs",
      bio: "Data scientist specializing in AI and machine learning solutions.",
      email: "michael@example.com",
    },
    {
      id: 4,
      name: "Emma Watson",
      photo: "https://randomuser.me/api/portraits/women/68.jpg",
      skills: ["Finance", "Excel", "Power BI"],
      location: "UK",
      experience: "6 yrs",
      bio: "Financial analyst skilled in data visualization and reporting.",
      email: "emma@example.com",
    },
  ];

  const filteredTalents = talents.filter(
    (talent) =>
      (filter === "All" || talent.skills.includes(filter)) &&
      talent.name.toLowerCase().includes(search.toLowerCase())
  );

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
      padding: "40px",
      fontFamily: "'Poppins', sans-serif",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    header: {
      textAlign: "center",
      marginBottom: "30px",
      fontSize: "32px",
      fontWeight: "bold",
    },
    controls: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "15px",
      marginBottom: "40px",
      flexWrap: "wrap",
      width: "100%",
      maxWidth: "800px",
    },
    search: {
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      width: "280px",
    },
    select: {
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      cursor: "pointer",
      width: "180px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "25px",
      width: "100%",
      maxWidth: "1200px",
    },
    card: {
      background: "#111",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
    photo: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      marginBottom: "12px",
      objectFit: "cover",
    },
    name: { fontSize: "20px", fontWeight: "bold", marginBottom: "8px" },
    skills: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginBottom: "12px",
      justifyContent: "center",
    },
    skillTag: {
      background: "#2575fc",
      padding: "6px 12px",
      borderRadius: "8px",
      fontSize: "12px",
      color: "#fff",
    },
    info: { fontSize: "14px", marginBottom: "5px" },
    button: {
      marginTop: "15px",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "#00c6ff",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      width: "100%",
      maxWidth: "200px",
    },
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.header}> Discover Talent</h1>

      {/* Search + Filter */}
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search talent..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Skills</option>
          <option value="React">React</option>
          <option value="UI/UX">UI/UX</option>
          <option value="AI/ML">AI/ML</option>
          <option value="Finance">Finance</option>
        </select>
      </div>

      {/* Talent Cards */}
      <div style={styles.grid}>
        {filteredTalents.map((talent) => (
          <motion.div
            key={talent.id}
            style={styles.card}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <img src={talent.photo} alt="profile" style={styles.photo} />
            <h2 style={styles.name}>{talent.name}</h2>
            <div style={styles.skills}>
              {talent.skills.map((skill, index) => (
                <span key={index} style={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
            <p style={styles.info}> {talent.location}</p>
            <p style={styles.info}> Experience: {talent.experience}</p>
            <motion.button
              style={styles.button}
              whileHover={{ backgroundColor: "#6a11cb", scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/talent/${talent.id}`, { state: { talent } })}
            >
              Hire / Connect
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Talent;
