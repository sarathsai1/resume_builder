import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ResumePreview = ({ resumeData, onBack }) => {
  const printRef = useRef();

  const exportPDF = () => {
    if (!printRef.current) return;

    html2canvas(printRef.current).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save("resume.pdf");
    });
  };

  // Helper for colored status badge
  const getStatusBadge = (status) => {
    let style = {
      padding: "8px 22px",
      borderRadius: "18px",
      color: "white",
      fontWeight: "700",
      fontSize: "1rem",
      marginLeft: "18px",
      minWidth: "100px",
      textAlign: "center",
      boxShadow: "0 3px 10px rgba(0,0,0,0.13)",
      display: "inline-block",
    };
    if (status === "Verified") {
      style.background = "#22c55e";
    } else if (status === "Verifying") {
      style.background = "#facc15";
      style.color = "#334155";
    } else {
      style.background = "#ef4444";
    }
    return <span style={style}>{status}</span>;
  };

  // Default/destructured resumeData fields
  const {
    personalInfo = {},
    summary = "",
    experience = [],
    education = [],
    internships = [],
    hackathons = [],
    certifications = [],
    skills = "",
  } = resumeData || {};

  // Styles
  const containerStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px",
    background: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#222",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.07)",
    display: "flex",
    gap: "32px",
  };

  const leftColStyle = {
    flexBasis: "30%",
    borderRight: "1px solid #ddd",
    paddingRight: "24px",
  };

  const rightColStyle = {
    flexBasis: "70%",
    paddingLeft: "24px",
  };

  const sectionHeadingStyle = {
    fontWeight: "700",
    fontSize: "1.25rem",
    marginBottom: "12px",
    marginTop: "26px",
    borderBottom: "2px solid #3b82f6",
    paddingBottom: "6px",
    color: "#3730a3",
  };

  const skillBadgeStyle = {
    display: "inline-block",
    background: "#e0e7ff",
    color: "#222",
    borderRadius: "16px",
    padding: "6px 16px",
    fontSize: "0.95rem",
    margin: "3px 7px 3px 0",
    fontWeight: 500,
  };

  // Utility: skills input (string or array)
  const normalizeArray = (val) =>
    Array.isArray(val)
      ? val
      : typeof val === "string" && val.trim() !== ""
      ? val.split(",").map((x) => x.trim())
      : [];

  const skillsArray = normalizeArray(skills);

  return (
    <>
      <div ref={printRef} style={containerStyle}>
        <aside style={leftColStyle}>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "900",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "0.5rem",
            }}
          >
            {personalInfo.name || "Your Name"}
          </h1>
          <div
            style={{
              fontSize: "1.1rem",
              fontWeight: "600",
              marginBottom: "18px",
              color: "#4b5563",
            }}
          >
            {personalInfo.headline || "Your Profession"}
          </div>
          <div style={{ fontSize: "0.95rem", color: "#333", lineHeight: 1.5 }}>
            <div>{personalInfo.email || ""}</div>
            <div>{personalInfo.phone || ""}</div>
            <div>{personalInfo.location || ""}</div>
          </div>
          {skillsArray.length > 0 && (
            <>
              <div style={sectionHeadingStyle}>Skills</div>
              <div>
                {skillsArray.map((skill, idx) => (
                  <span key={idx} style={skillBadgeStyle}>
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}
          {/* Certification section as per your image */}
          {certifications.length > 0 && (
            <>
              <div style={sectionHeadingStyle}>Certifications</div>
              <div style={{ marginTop: 12 }}>
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    style={{
                      background: "#f1f5f9",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 18,
                      padding: "18px 28px",
                      boxShadow: "0 2px 12px #e0e7ff",
                    }}
                  >
                    <span style={{ fontSize: "1.15rem", fontWeight: 500, color: "#334155" }}>
                      {cert.title}
                    </span>
                    {getStatusBadge(cert.status)}
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>

        <main style={rightColStyle}>
          <div>
            <div style={sectionHeadingStyle}>Professional Summary</div>
            <p>{summary || "Add your professional summary here."}</p>
          </div>
          <div>
            <div style={sectionHeadingStyle}>Experience</div>
            {experience.length > 0 ? (
              experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "18px" }}>
                  <strong>{exp.role || "Job Title"}</strong>
                  {exp.company && (
                    <span style={{ color: "#555", fontWeight: "400" }}>
                      {" "}
                      | {exp.company}
                    </span>
                  )}
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>
                    {exp.start} - {exp.end}
                  </div>
                  {exp.description && (
                    <ul style={{ marginTop: "6px", marginLeft: "18px" }}>
                      {exp.description.split("\n").map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <p>No experience listed.</p>
            )}
          </div>
          <div>
            <div style={sectionHeadingStyle}>Internships</div>
            {internships.length > 0 ? (
              internships.map((item) => (
                <div key={item.id} style={{ marginBottom: "18px" }}>
                  <strong>{item.role}</strong>
                  {item.company && (
                    <span style={{ color: "#555", fontWeight: "400" }}>
                      {" "}
                      | {item.company}
                    </span>
                  )}
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>
                    {item.start} - {item.end}
                  </div>
                  {item.description && (
                    <ul style={{ marginTop: "6px", marginLeft: "18px" }}>
                      {item.description.split("\n").map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))
            ) : (
              <p>No internships listed.</p>
            )}
          </div>
          <div>
            <div style={sectionHeadingStyle}>Hackathons</div>
            {hackathons.length > 0 ? (
              hackathons.map((hack) => (
                <div key={hack.id} style={{ marginBottom: "18px" }}>
                  <strong>{hack.name}</strong>
                  {hack.position && (
                    <span style={{ color: "#555", fontWeight: "400" }}>
                      {" "}
                      | {hack.position}
                    </span>
                  )}
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>{hack.year}</div>
                  {hack.projectLink && (
                    <div>
                      <a
                        href={hack.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#2563eb" }}
                      >
                        Project Link
                      </a>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No hackathons listed.</p>
            )}
          </div>
          <div>
            <div style={sectionHeadingStyle}>Education</div>
            {education.length > 0 ? (
              education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "16px" }}>
                  <strong>{edu.degree || "Degree"}</strong>
                  {edu.school && (
                    <span style={{ color: "#555", fontWeight: "400" }}> | {edu.school}</span>
                  )}
                  <div style={{ fontSize: "0.9rem", color: "#666" }}>{edu.end}</div>
                </div>
              ))
            ) : (
              <p>No education listed.</p>
            )}
          </div>
        </main>
      </div>
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <button
          onClick={onBack}
          style={{
            marginRight: 12,
            padding: "10px 20px",
            fontSize: "1rem",
            borderRadius: 5,
            cursor: "pointer",
            background: "#f1f5f9"
          }}
        >
          ← Back to Edit
        </button>
        <button
          onClick={exportPDF}
          style={{
            padding: "10px 20px",
            fontSize: "1rem",
            borderRadius: 5,
            cursor: "pointer",
            backgroundColor: "#2563eb",
            border: "none",
            color: "white",
          }}
        >
          Export as PDF
        </button>
      </div>
    </>
  );
};

export default ResumePreview;
