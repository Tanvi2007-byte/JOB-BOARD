import React, { useState } from "react";

const adviceData = [
  {
    title: "Career Growth ",
    tips: ["Always keep learning new skills.", "Set short-term and long-term goals."],
    more: "Career growth requires consistent upskilling, networking, and adapting to industry changes. Build habits that align with your goals and seek mentorship for guidance.",
    color: "#7E22CE"
  },
  {
    title: "Resume Tips ",
    tips: ["Keep it short and precise (1 page preferred).", "Highlight your achievements, not just tasks."],
    more: "A strong resume should be ATS-friendly, include measurable results, and avoid generic terms like 'hardworking'. Tailor it for every job application.",
    color: "#2563EB"
  },
  {
    title: "Interview Preparation ",
    tips: ["Research the company well before the interview.", "Practice common interview questions."],
    more: "Focus on your storytelling skills with the STAR method (Situation, Task, Action, Result). Prepare thoughtful questions to ask the interviewer.",
    color: "#EC4899"
  },
  {
    title: "Networking ",
    tips: ["Build strong LinkedIn connections.", "Attend job fairs and events."],
    more: "Networking opens hidden opportunities. Engage with professional communities, share your work online, and follow up with meaningful conversations.",
    color: "#06B6D4"
  }
];

export default function Advice() {
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center",
        background: "linear-gradient(to right, #0f172a, #2563eb, #06b6d4, #ffffff)"
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "white", marginBottom: "10px" }}>
         Career Advice
      </h1>
      <p style={{ color: "#e0f2fe", marginBottom: "30px" }}>
        Get expert tips to boost your career, crack interviews, and grow faster!
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          justifyContent: "center"
        }}
      >
        {adviceData.map((item, index) => (
          <div
            key={index}
            style={{
              background: item.color,
              color: "white",
              padding: "20px",
              borderRadius: "16px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
              textAlign: "left"
            }}
          >
            <h2 style={{ fontSize: "1.3rem", marginBottom: "10px" }}>{item.title}</h2>
            <ul>
              {item.tips.map((tip, i) => (
                <li key={i} style={{ marginBottom: "6px" }}>
                   {tip}
                </li>
              ))}
            </ul>

            {expanded === index && (
              <p style={{ marginTop: "10px", fontSize: "0.9rem", color: "#f0fdf4" }}>
                {item.more}
              </p>
            )}

            <button
              onClick={() => toggleExpand(index)}
              style={{
                marginTop: "12px",
                background: "white",
                color: "black",
                padding: "6px 14px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
                border: "none"
              }}
            >
              {expanded === index ? "Show Less" : "Read More"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
