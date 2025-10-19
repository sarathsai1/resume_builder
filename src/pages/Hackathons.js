import React, { useState } from "react";
import ai from "../assects/hackthons/ai.jpg";
import open from "../assects//hackthons/Open.jpg";
import healthtech from "../assects/hackthons/HealthTech.jpg";
import data from "../assects/hackthons/data.jpg";
import fin from "../assects/hackthons/fin.jpg";
import smart from "../assects/hackthons/smart.jpg";

const sampleHackathons = [
  {
    id: 1,
    name: "Global AI Hackathon 2025",
    position: "Winner",
    year: "2025",
    projectLink: "https://github.com/janedoe/global-ai-hackathon",
    certificateUrl: "https://example.com/certificates/ai2025.pdf",
    status: "Verified",
    recent: true,
    completed: true,
    bgImage: ai,
  },
  {
    id: 2,
    name: "Smart City Hackathon",
    position: "2nd Place",
    year: "2024",
    projectLink: "...",
    certificateUrl: "",
    status: "Unverified",
    recent: false,
    completed: true,
    bgImage: smart,
  },
  {
    id: 3,
    name: "FinTech Innovation Challenge",
    position: "Participant",
    year: "2023",
    projectLink: "https://github.com/janedoe/fintech-challenge",
    certificateUrl: "https://example.com/certificates/fintech2023.pdf",
    status: "Verifying",
    recent: true,
    completed: true,
    bgImage: fin,
  },
  {
    id: 4,
    name: "Open Source Hackfest",
    position: "Top 10",
    year: "2024",
    projectLink: "...",
    certificateUrl: "",
    status: "",
    recent: false,
    completed: false,
    bgImage: open,
  },
  {
    id: 5,
    name: "HealthTech Hackathon",
    position: "Winner",
    year: "2025",
    projectLink: "https://github.com/janedoe/healthtech-project",
    certificateUrl: "https://example.com/certificates/healthtech2025.pdf",
    status: "Verified",
    recent: false,
    completed: true,
    bgImage: healthtech,
  },
  {
    id: 6,
    name: "Smart City Hackathon 2026",
    position: "",
    year: "2026",
    projectLink: "",
    certificateUrl: "",
    status: "",
    recent: false,
    completed: false,
    applied: true,
    bgImage: smart,
  },
  {
    id: 7,
    name: "Open Data Challenge",
    position: "",
    year: "2026",
    projectLink: "",
    certificateUrl: "",
    status: "",
    recent: false,
    completed: false,
    applied: false,
    bgImage: data,
  },
];

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "verified":
      return "#22c55e"; // green
    case "verifying":
      return "#facc15"; // yellow
    case "unverified":
      return "#ef4444"; // red
    default:
      return "#6b7280";
  }
};

const Hackathons = ({ hackathons, setHackathons }) => {
  const [activeTab, setActiveTab] = React.useState("recent");
  const [applied, setApplied] = React.useState(sampleHackathons.filter((h) => h.applied).map((h) => h.id));

  const recentHackathons = sampleHackathons.filter((h) => h.recent);
  const completedHackathons = sampleHackathons.filter((h) => h.completed);
  const upcomingHackathons = sampleHackathons.filter((h) => !h.completed);

  const handleApply = (id) => {
    setApplied([...applied, id]);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "auto", padding: 24, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h1 style={{ fontSize: 32, fontWeight: "700", color: "#2563eb", textAlign: "center", marginBottom: 24 }}>
        Hackathons Overview
      </h1>

      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 32 }}>
        {["recent", "completed", "upcoming"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 28px",
              fontWeight: activeTab === tab ? "700" : "500",
              color: activeTab === tab ? "white" : "#2563eb",
              backgroundColor: activeTab === tab ? "#2563eb" : "white",
              border: "2px solid #2563eb",
              borderRadius: 20,
              cursor: "pointer",
              boxShadow: activeTab === tab ? "0 6px 20px rgba(37,99,235,0.6)" : "none",
              transition: "all 0.3s ease",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)} Hackathons
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {(activeTab === "recent" ? recentHackathons : activeTab === "completed" ? completedHackathons : upcomingHackathons).map((hack) => (
          <div
            key={hack.id}
            style={{
              backgroundImage: `url(${hack.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: 16,
              color: "white",
              padding: 24,
              minHeight: 260,
              position: "relative",
              cursor: "default",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
              transition: "transform 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.3)";
            }}
          >
            <div style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.9)" }}>
              <h3 style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>{hack.name}</h3>
              {hack.position && <p style={{ fontWeight: "600", margin: 0 }}>Position: {hack.position}</p>}
              {hack.year && <p style={{ margin: "8px 0 0", fontSize: 14 }}>Year: {hack.year}</p>}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {hack.projectLink && (
                <a
                  href={hack.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    padding: "8px 18px",
                    borderRadius: 8,
                    fontWeight: "600",
                    textDecoration: "none",
                    boxShadow: "0 6px 18px rgba(37, 99, 235, 0.6)",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
                >
                  View Project
                </a>
              )}

              {activeTab === "completed" ? (
                hack.certificateUrl ? (
                  <a
                    href={hack.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#334155",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: 8,
                      fontWeight: "600",
                      textDecoration: "none",
                      boxShadow: "0 6px 20px rgba(51,65,85,0.7)",
                      transition: "background-color 0.3s ease",
                      marginLeft: 8,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1f2937")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#334155")}
                  >
                    View Certificate
                  </a>
                ) : (
                  <span
                    style={{
                      color: "#ddd",
                      fontStyle: "italic",
                      marginLeft: 8,
                      fontWeight: "600",
                    }}
                  >
                    No Certificate
                  </span>
                )
              ) : activeTab === "upcoming" ? (
                applied.includes(hack.id) ? (
                  <span
                    style={{
                      backgroundColor: "#22c55e",
                      color: "white",
                      padding: "6px 14px",
                      borderRadius: 20,
                      fontWeight: "700",
                      fontSize: 14,
                      textAlign: "center",
                      userSelect: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Applied
                  </span>
                ) : (
                  <button
                    onClick={() => setApplied([...applied, hack.id])}
                    style={{
                      backgroundColor: "#2563eb",
                      color: "white",
                      padding: "6px 16px",
                      borderRadius: 20,
                      fontWeight: "700",
                      fontSize: 14,
                      cursor: "pointer",
                      border: "none",
                      boxShadow: "0 6px 20px rgba(37, 99, 235, 0.7)",
                      transition: "background-color 0.3s ease",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
                  >
                    Apply Now
                  </button>
                )
              ) : null}
            </div>

            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                borderRadius: 16,
                backgroundColor: "rgba(0,0,0,0.35)",
                zIndex: -1,
              }}
            />
          </div>
        ))}
        {((activeTab === "recent" && recentHackathons.length === 0) ||
          (activeTab === "completed" && completedHackathons.length === 0) ||
          (activeTab === "upcoming" && upcomingHackathons.length === 0)) && (
          <p style={{ gridColumn: "1 / -1", textAlign: "center", color: "#64748b" }}>
            No hackathons found for this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Hackathons;
