import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Companies = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [followed, setFollowed] = useState([]);
  const navigate = useNavigate();

  //  Companies with real logos
  const companies = [
    {
      id: 1,
      name: "Tech Corp",
      logo: "https://cdn-icons-png.flaticon.com/512/906/906324.png", // IT logo
      industry: "IT",
      location: "India",
      rating: 4.5,
      description: "Leading innovator in cloud computing & AI solutions.",
    },
    {
      id: 2,
      name: "Design Studio",
      logo: "https://cdn-icons-png.flaticon.com/512/1055/1055646.png", // Design logo
      industry: "Design",
      location: "USA",
      rating: 4.2,
      description: "Creative agency specializing in branding & UI/UX.",
    },
    {
      id: 3,
      name: "AI Hub",
      logo: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png", // AI logo
      industry: "AI/ML",
      location: "Canada",
      rating: 4.8,
      description: "Building next-gen AI-driven data solutions.",
    },
    {
      id: 4,
      name: "Finance Plus",
      logo: "https://cdn-icons-png.flaticon.com/512/3135/3135706.png", // Finance logo
      industry: "Finance",
      location: "UK",
      rating: 4.0,
      description: "Trusted financial services and fintech innovation.",
    },
  ];

  const filteredCompanies = companies.filter(
    (company) =>
      (filter === "All" || company.industry === filter) &&
      company.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleFollow = (company) => {
    if (followed.includes(company.id)) {
      setFollowed(followed.filter((id) => id !== company.id));
    } else {
      setFollowed([...followed, company.id]);
      navigate("/following", { state: { company } });
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #000428, #004e92, #00c6ff, #ffffff)",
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
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gap: "25px",
      width: "100%",
    },
    card: {
      background: "#111",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
    },
    logo: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      marginBottom: "10px",
    },
    name: { fontSize: "20px", fontWeight: "bold", marginBottom: "5px" },
    description: { fontSize: "14px", marginBottom: "10px", color: "#ddd" },
    info: { fontSize: "14px", marginBottom: "5px" },
    button: {
      marginTop: "10px",
      padding: "10px",
      borderRadius: "10px",
      border: "none",
      background: "#2575fc",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      width: "100%",
    },
    followedButton: {
      marginTop: "10px",
      padding: "10px",
      borderRadius: "10px",
      border: "none",
      background: "#22c55e",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      width: "100%",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.header}> Explore Companies</h1>

        {/* Search + Filter */}
        <div style={styles.controls}>
          <input
            type="text"
            placeholder=" Search companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={styles.select}
          >
            <option value="All">All</option>
            <option value="IT">IT</option>
            <option value="Design">Design</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        {/* Company Cards */}
        <div style={styles.grid}>
          {filteredCompanies.map((company) => (
            <motion.div
              key={company.id}
              style={styles.card}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img src={company.logo} alt="logo" style={styles.logo} />
              <h2 style={styles.name}>{company.name}</h2>
              <p style={styles.description}>{company.description}</p>
              <p style={styles.info}> {company.location}</p>
              <p style={styles.info}> {company.industry}</p>
              <p style={styles.info}> {company.rating}/5</p>
              <motion.button
                style={
                  followed.includes(company.id)
                    ? styles.followedButton
                    : styles.button
                }
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleFollow(company)}
              >
                {followed.includes(company.id) ? "Following " : "Follow"}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;
