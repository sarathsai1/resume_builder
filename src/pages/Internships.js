import React, { useState } from "react";
import fronted from "../assects/interships/image.png";
import data from "../assects/interships/data.jpg";
import ml from "../assects/interships/ml.jpg";
import mobile from "../assects/interships/Mobile.jpg";
import backend from "../assects/interships/backend.jpg";
import cloud from "../assects/interships/cloud.jpg";
import devops from "../assects/interships/devops.jpg";
const sampleInternships = [
  {
    id: 1,
    role: "Frontend Developer Intern",
    company: "Tech Innovations Inc.",
    start: "Jan 2025",
    end: "Jun 2025",
    description: "Developed user-friendly web interfaces using React and Redux.",
    bgImage: fronted,
    completed: true,
    certificateUrl: "",
    verified: false,
  },
  {
    id: 2,
    role: "Data Analyst Intern",
    company: "DataWorks",
    start: "Jun 2024",
    end: "Dec 2024",
    description: "Analyzed sales data and provided insights to improve marketing strategies.",
    bgImage: data,
    completed: true,
    certificateUrl: "https://example.com/certificates/data-analyst.pdf",
    verified: true,
  },
  {
    id: 3,
    role: "Backend Developer Intern",
    company: "Simplify Solutions",
    start: "May 2023",
    end: "Nov 2023",
    description: "Built RESTful APIs using Node.js and Express.",
    bgImage:backend,
    completed: false,
    certificateUrl: "",
    verified: false,
  },
 
   
  {
    id: 6,
    role: "cloud Engineer Intern",
    company: "IBM",
    start: "Nov 2025",
    end: "Apr 2026",
    description: "Designed and managed cloud infrastructure on AWS.",
    bgImage:cloud,
    completed: false,
    certificateUrl: "",
    verified: false,
  },
  {
    id: 4,
    role: "Machine Learning Intern",
    company: "AI Labs",
    start: "Jan 2023",
    end: "Jun 2023",
    description: "Developed ML models to predict customer churn.",
    bgImage: ml,
    completed: true,
    certificateUrl: "",
    verified: false,
  },
  {
    id: 5,
    role: "Mobile Developer Intern",
    company: "App Creators",
    start: "Jul 2022",
    end: "Dec 2022",
    description: "Built cross-platform mobile apps using React Native.",
    bgImage: mobile,
    completed: true,
    certificateUrl: "https://example.com/certificates/mobile-dev.pdf",
    verified: true,
  },
];

const Internships = () => {
  const [internships, setInternships] = useState(sampleInternships);

  const handleCertificateUpload = (id, event) => {
    const file = event.target.files[0];
    if (!file) return;
    const updatedInternships = internships.map((internship) => {
      if (internship.id === id) {
        return {
          ...internship,
          certificateUrl: URL.createObjectURL(file),
          verified: false,
        };
      }
      return internship;
    });
    setInternships(updatedInternships);
  };

  const verifyCertificate = (id) => {
    const updatedInternships = internships.map((internship) => {
      if (internship.id === id && internship.certificateUrl) {
        return {
          ...internship,
          verified: true,
        };
      }
      return internship;
    });
    setInternships(updatedInternships);
  };

  const completedInternships = internships.filter((i) => i.completed);
  const upcomingInternships = internships.filter((i) => !i.completed);
const [appliedIds, setAppliedIds] = useState({});

  const applyForInternship = (id) => {
    setAppliedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: "auto" }}>
      <h1
        style={{
          fontSize: 32,
          fontWeight: "700",
          marginBottom: 32,
          textAlign: "center",
          color: "#2563eb",
        }}
      >
        Internship Experiences
      </h1>

      {/* Completed Internships */}
      <h2 style={{ marginBottom: 20, color: "#1e3a8a" }}>Completed Internships</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 24,
          marginBottom: 48,
        }}
      >
        {completedInternships.length === 0 && <p>No completed internships found.</p>}
        {completedInternships.map((internship) => (
          <div
            key={internship.id}
            style={{
              position: "relative",
              borderRadius: 16,
              color: "rgba(253, 253, 253, 0.93)",
              padding: 24,
              minHeight: 280,
              boxShadow: "0 12px 24px rgba(237, 155, 12, 0.59)",
              cursor: "default",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.3s ease",
              backgroundImage: `url(${internship.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.25)";
            }}
          >
            <div style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.9)" }}>
              <h3 style={{ fontSize: 22, fontWeight: "700", marginBottom: 10 }}>
                {internship.role}
              </h3>
              <p style={{ fontWeight: "600", fontSize: 15, margin: 0 }}>{internship.company}</p>
              <p style={{ fontSize: 14, margin: 0 }}>
                {internship.start} - {internship.end}
              </p>
              <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.4 }}>
                {internship.description}
              </p>
            </div>
            <div>
              {!internship.certificateUrl ? (
                <>
                  <label
                    htmlFor={`upload-certificate-${internship.id}`}
                    style={{
                      backgroundColor: "#ff6600",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontWeight: "700",
                      fontSize: 14,
                      marginTop: 12,
                      display: "inline-block",
                    }}
                  >
                    Upload Certificate
                  </label>
                  <input
                    id={`upload-certificate-${internship.id}`}
                    type="file"
                    accept="application/pdf,image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleCertificateUpload(internship.id, e)}
                  />
                </>
              ) : (
                <div style={{ marginTop: 12 }}>
                  <a
                    href={internship.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#2563eb",
                      padding: "6px 14px",
                      borderRadius: 8,
                      color: "white",
                      fontWeight: "700",
                      textDecoration: "none",
                      marginRight: 12,
                      fontSize: 14,
                      display: "inline-block",
                    }}
                  >
                    View Certificate
                  </a>
                  {!internship.verified ? (
                    <button
                      onClick={() => verifyCertificate(internship.id)}
                      style={{
                        backgroundColor: "#facc15",
                        border: "none",
                        padding: "6px 14px",
                        borderRadius: 8,
                        fontWeight: "700",
                        cursor: "pointer",
                        fontSize: 14,
                      }}
                    >
                      Verify
                    </button>
                  ) : (
                    <span
                      style={{
                        backgroundColor: "#22c55e",
                        padding: "6px 14px",
                        borderRadius: 8,
                        fontWeight: "700",
                        fontSize: 14,
                      }}
                    >
                      Verified
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div
                className="hide-scrollbar"
                style={{
                    display: "flex",
                    flexDirection:"column",
                    gap: 16,
                    overflowX: "auto",
                    paddingBottom: 12,
                }}
            >
                {/* Upcoming Internships - horizontal cards */}
                <h2 style={{ marginBottom: 20, color: "#1e3a8a" }}>Upcoming Internships</h2>
                <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 12 }}>
                    {upcomingInternships.length === 0 && <p>No upcoming internships scheduled.</p>}
                    {upcomingInternships.map(({ id, role, company, start, lastApply, description, bgImage }) => (
                        <div
                            key={id}
                            style={{
                                flex: "0 0 350px",
                                backgroundColor: "#f0f4ff",
                                borderRadius: 16,
                                padding: 20,
                                boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                                cursor: "pointer",
                                display: "flex",
                                flexDirection: "column",
                                gap: 12,

                            }}
                        >
                            {bgImage && (
                                <img
                                    src={bgImage}
                                    alt={role}
                                    style={{ width: "100%", height: 120, borderRadius: 12, objectFit: "cover", marginBottom: 12 }}
                                />
                            )}
                            <h3 style={{ margin: 0, fontWeight: "700", color: "#2563eb" }}>{role}</h3>
                            <p style={{ margin: 0, fontWeight: "600" }}>{company}</p>
                            <p style={{ margin: 0, fontSize: 13, fontStyle: "italic", color: "#475569" }}>
                                Start Date: {start}
                            </p>
                            <p style={{ margin: 0, fontSize: 13, fontStyle: "italic", color: "#ef4444" }}>
                                Last Apply: {lastApply}
                            </p>
                            <p style={{ margin: 0, color: "#334155" }}>{description}</p>

                            {!appliedIds[id] ? (
                                <button
                                    onClick={() => applyForInternship(id)}
                                    style={{
                                        backgroundColor: "#2563eb",
                                        color: "white",
                                        padding: "10px 22px",
                                        borderRadius: 10,
                                        border: "none",
                                        fontWeight: "700",
                                        cursor: "pointer",
                                        alignSelf: "flex-start",
                                        boxShadow: "0 6px 20px rgba(37, 99, 235, 0.7)",
                                        transition: "background-color 0.3s ease",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
                                >
                                    Apply Now
                                </button>
                            ) : (
                                <p
                                    style={{
                                        marginTop: 8,
                                        padding: "8px 12px",
                                        backgroundColor: "#22c55e",
                                        color: "white",
                                        fontWeight: "700",
                                        borderRadius: 10,
                                        maxWidth: 280,
                                        userSelect: "none",
                                        alignSelf: "flex-start",
                                        textAlign: "center",
                                    }}
                                >
                                    Application submitted! Certificate granted after completion.
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        
    </div>
  );
};

export default Internships;
