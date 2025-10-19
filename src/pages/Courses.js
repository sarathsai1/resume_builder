import React, { useState } from "react";
import ml from "../assects/courses/ml.jpg";
import dsa from "../assects/courses/dsa.jpg";
import reactjs from "../assects/courses/reactjs.jpg";
import py from "../assects/courses/py.jpg";
import javas from "../assects/courses/js.jpg";
import react from "react";
const sampleCourses = [
  {
    id: 1,
    title: "React for Beginners",
    provider: "Udemy",
    completionDate: "2025-07-15",
    certificateLink: "https://example.com/certificate/react",
    status: "Verified",
    bgImage:
      reactjs,
    ongoing: false,
    upcoming: false,
  },
  {
    id: 2,
    title: "Advanced Python Programming",
    provider: "Coursera",
    completionDate: null,
    certificateLink: "",
    status: "",
    bgImage:
     py,
    ongoing: true,
    upcoming: false,
  },
  {
    id: 3,
    title: "Data Structures and Algorithms",
    provider: "edX",
    completionDate: null,
    certificateLink: "",
    status: "",
    bgImage:
      dsa,
    ongoing: false,
    upcoming: true,
    applied: true,
  },
  {
    id: 4,
    title: "JavaScript Essentials",
    provider: "Pluralsight",
    completionDate: null,
    certificateLink: "",
    status: "",
    bgImage:
     javas,
    ongoing: true,
    upcoming: false,
  },
  {
    id: 5,
    title: "Machine Learning Basics",
    provider: "Coursera",
    completionDate: null,
    certificateLink: "",
    status: "",
    bgImage:ml,
    ongoing: false,
    upcoming: true,
    applied: false,
  },
];

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "verified":
      return "#22c55e";
    case "verifying":
      return "#facc15";
    case "unverified":
      return "#ef4444";
    default:
      return "#6b7280";
  }
};

const Courses = () => {
  const [activeTab, setActiveTab] = useState("completed");
  const [appliedCourses, setAppliedCourses] = useState(
    sampleCourses.filter((c) => c.applied).map((c) => c.id)
  );

  const completedCourses = sampleCourses.filter(
    (c) => !c.ongoing && !c.upcoming
  );
  const ongoingCourses = sampleCourses.filter((c) => c.ongoing);
  const upcomingCourses = sampleCourses.filter((c) => c.upcoming);

  const applyForCourse = (id) => {
    setAppliedCourses((prev) => [...prev, id]);
  };

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 1200,
        margin: "auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: 32,
          fontWeight: "700",
          marginBottom: 24,
          textAlign: "center",
          color: "#2563eb",
        }}
      >
        Courses
      </h1>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          marginBottom: 32,
        }}
      >
        {["completed", "ongoing", "upcoming"].map((tab) => (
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
              boxShadow:
                activeTab === tab ? "0 6px 20px rgba(37,99,235,0.6)" : "none",
              transition: "all 0.3s ease",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)} Courses
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {(activeTab === "completed"
          ? completedCourses
          : activeTab === "ongoing"
          ? ongoingCourses
          : upcomingCourses
        ).map(
          ({
            id,
            title,
            provider,
            completionDate,
            certificateLink,
            status,
            bgImage,
          }) => (
            <div
              key={id}
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: 16,
                padding: 20,
                minHeight: 220,
                color: "white",
                cursor: "default",
                position: "relative",
                boxShadow: "0 12px 24px rgba(0,0,0,0.2)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
              }}
            >
              <div style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.9)" }}>
                <h3 style={{ fontSize: 22, fontWeight: "700", marginBottom: 10 }}>
                  {title}
                </h3>
                <p style={{ margin: 0, fontWeight: "600" }}>Provider: {provider}</p>
                {activeTab === "completed" && completionDate && (
                  <p style={{ margin: 0 }}>Completed on: {completionDate}</p>
                )}
              </div>

              {activeTab === "completed" && (
                <div
                  style={{
                    marginTop: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {certificateLink ? (
                    <a
                      href={certificateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: "#2563eb",
                        color: "white",
                        padding: "8px 12px",
                        borderRadius: 8,
                        textDecoration: "none",
                        fontWeight: "600",
                        boxShadow: "0 4px 12px rgba(37, 99, 235, 0.6)",
                        transition: "background-color 0.3s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#1e40af")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#2563eb")
                      }
                    >
                      View Certificate
                    </a>
                  ) : (
                    <span style={{ fontStyle: "italic", color: "#ddd" }}>
                      No Certificate
                    </span>
                  )}

                  <span
                    style={{
                      backgroundColor: getStatusColor(status),
                      padding: "4px 12px",
                      borderRadius: 20,
                      fontWeight: "700",
                      fontSize: 14,
                      color: "white",
                      textTransform: "capitalize",
                      boxShadow: `0 4px 10px ${getStatusColor(status)}`,
                    }}
                  >
                    {status || "Unknown"}
                  </span>
                </div>
              )}

              {activeTab === "ongoing" && (
                <button
                  style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: 12,
                    padding: "8px 20px",
                    cursor: "pointer",
                    fontWeight: "700",
                    marginTop: 10,
                    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.7)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1e40af")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2563eb")
                  }
                  onClick={() => alert(`Continuing course: ${title}`)}
                >
                  Continue
                </button>
              )}

              {activeTab === "upcoming" && (
                <>
                  {appliedCourses.includes(id) ? (
                    <span
                      style={{
                        backgroundColor: "#22c55e",
                        color: "white",
                        padding: "6px 14px",
                        borderRadius: 20,
                        fontWeight: "700",
                        fontSize: 14,
                        userSelect: "none",
                        whiteSpace: "nowrap",
                        marginTop: 10,
                        display: "inline-block",
                        textAlign:"center"
                      }}
                    >
                      Applied
                    </span>
                  ) : (
                    <button
                      style={{
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: 12,
                        padding: "8px 20px",
                        cursor: "pointer",
                        fontWeight: "700",
                        marginTop: 10,
                        boxShadow: "0 8px 20px rgba(37, 99, 235, 0.7)",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#1e40af")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#2563eb")
                      }
                      onClick={() => applyForCourse(id)}
                    >
                      Apply Now
                    </button>
                  )}
                </>
              )}

              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "rgba(0,0,0,0.35)",
                  borderRadius: 16,
                  zIndex: -1,
                }}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Courses;
