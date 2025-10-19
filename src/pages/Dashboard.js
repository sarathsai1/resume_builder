import React from "react";

const Dashboard = ({ user, resumeData }) => {
  const stats = [
    { id: 1, title: "Internships", value: resumeData?.internships?.length || 3, icon: "💼" },
    { id: 2, title: "Courses", value: resumeData?.courses?.length || 6, icon: "🎓" },
    { id: 3, title: "Hackathons", value: resumeData?.hackathons?.length || 3, icon: "🏆" },
    { id: 4, title: "Projects", value: resumeData?.projects?.length || 20, icon: "✅" },
  ];

  const recentResumeDate = resumeData?.lastUpdated
    ? new Date(resumeData.lastUpdated).toLocaleDateString()
    : "Not updated yet";

  const certifications = resumeData?.certifications || [
    { name: "AWS Certified Developer", status: "Verified" },
    { name: "React Professional", status: "Verifying" },
    { name: "Google Data Analytics", status: "Unverified" },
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
        return "#6b7280"; // gray
    }
  };

  return (
    <div
      style={{
        maxWidth: 960,
        margin: "50px auto",
        padding: 24,
        fontFamily: "Inter, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "linear-gradient(to right, #fffaf0ff, #ffffff)",
        borderRadius: 20,
        boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
        color: "#1e293b",
      }}
    >
      <section
  style={{
    background: "linear-gradient(135deg, #4f46e5, #2563eb)",
    borderRadius: 24,
    color: "white",
    padding: "4px 3px",
    marginBottom: 56,
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(37, 99, 235, 0.4)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: 720,
    marginLeft: "auto",
    marginRight: "auto",
  }}
>
  <h1 style={{ fontSize: 36, fontWeight: "900", marginBottom: 16, letterSpacing: "0.05em", lineHeight: 1.1 }}>
    Welcome back, {user?.name || "Sai"}
  </h1>
  <p style={{ fontSize: 13, fontWeight: "400", maxWidth: 600, margin: "0 auto", lineHeight: 1.6 }}>
    Harness the power of your real achievements. Our platform empowers you to build a verified dynamic resume through certifications, internships, courses, and projects.
  </p>
</section>


     <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
          marginBottom: 40,
        }}
      >
        {stats.map(({ id, title, value }) => (
          <div
            key={id}
            style={{
              flex: "1 1 0",
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 24,
              boxShadow: "0 2px 10px rgba(62, 17, 224, 0.08)",
              textAlign: "center",
              cursor: "default",
              userSelect: "none",
            }}
          >
            <p
              style={{
                fontWeight: "700",
                fontSize: 24,
                marginBottom: 6,
                color: "#f07b0eff",
              }}
            >
              {value}
            </p>
            <p style={{ fontWeight: "600", fontSize: 16, color: "#0b6df7ff" }}>
              {title}
            </p>
          </div>
        ))}
      </div>

      {/* Resume Snapshot */}
      <section
        style={{
          backgroundColor: "white",
          padding: 36,
          borderRadius: 16,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
          maxWidth: 720,
          margin: "0 auto 44px",
        }}
      >
        <h2 style={{ marginBottom: 24, fontWeight: "700", fontSize: 26, color: "#2563eb" }}>
          Resume Snapshot
        </h2>
        <p style={{ fontSize: 18, fontWeight: "600" }}>
          <strong>Last Updated:</strong> {recentResumeDate}
        </p>
        <p style={{ fontSize: 16, color: "#475569", marginTop: 12 }}>
          {resumeData?.summary || "No summary available"}
        </p>

        <h3 style={{ marginTop: 32, marginBottom: 16, fontWeight: "700", fontSize: 18, color: "#3730a3" }}>
          Certifications
        </h3>
        <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
          {certifications.length === 0 && <li>No certifications found</li>}
          {certifications.map(({ name, status }, idx) => (
            <li
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
                padding: "10px 14px",
                borderRadius: 12,
                backgroundColor: "#f1f5f9",
                fontWeight: "600",
                fontSize: 16,
                color: "#334155",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <span>{name}</span>
              <span
                style={{
                  backgroundColor: getStatusColor(status),
                  color: "white",
                  padding: "4px 12px",
                  borderRadius: 20,
                  fontWeight: "700",
                  fontSize: 14,
                  textTransform: "capitalize",
                  boxShadow: `0 2px 6px ${getStatusColor(status)}`,
                }}
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Dashboard;
