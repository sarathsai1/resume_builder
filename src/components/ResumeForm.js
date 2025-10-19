import React, { useState } from "react";
import ResumePreview from "../components/ResumePreview";

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "1rem",
  outline: "none",
  boxSizing: "border-box",
};

const textareaStyle = {
  ...inputStyle,
  minHeight: "90px",
  resize: "vertical",
};

const sectionTitleStyle = {
  fontWeight: "700",
  fontSize: "1.25rem",
  marginTop: "26px",
  marginBottom: "12px",
  borderBottom: "2px solid #3b82f6",
  paddingBottom: "6px",
  color: "#1e40af",
};

const addButtonStyle = {
  padding: "8px 16px",
  backgroundColor: "#10b981",
  color: "white",
  fontWeight: "600",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  boxShadow: "0 3px 6px rgba(16, 185, 129, 0.4)",
  transition: "background-color 0.3s ease",
  marginBottom: "20px",
};

const removeButtonStyle = {
  padding: "6px 12px",
  backgroundColor: "#ef4444",
  color: "white",
  fontWeight: "600",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  boxShadow: "0 3px 6px rgba(239, 68, 68, 0.4)",
  transition: "background-color 0.3s ease",
  fontSize: "0.9rem",
  marginTop: "6px",
};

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

const ResumeForm = ({ resumeData, setResumeData }) => {
  const [isPreview, setIsPreview] = useState(false);
  const onPreview = () => setIsPreview(true);
  const onBack = () => setIsPreview(false);

  if (isPreview) {
    return <ResumePreview resumeData={resumeData} onBack={onBack} />;
  }

  // Safe array normalization
  const certifications = Array.isArray(resumeData?.certifications) ? resumeData.certifications : [];
  const experience = Array.isArray(resumeData?.experience) ? resumeData.experience : [];
  const education = Array.isArray(resumeData?.education) ? resumeData.education : [];
  const internships = Array.isArray(resumeData?.internships) ? resumeData.internships : [];
  const hackathons = Array.isArray(resumeData?.hackathons) ? resumeData.hackathons : [];
  const personalInfo = resumeData?.personalInfo || {};

  // Handlers
  const updatePersonalInfo = (field, value) => {
    setResumeData({
      ...resumeData,
      personalInfo: { ...personalInfo, [field]: value },
    });
  };

  const updateFieldInArray = (section, id, field, value) => {
    setResumeData({
      ...resumeData,
      [section]: (resumeData[section] || []).map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const addNewItem = (section) => {
    const newItem = { id: Date.now() };
    switch (section) {
      case "experience":
        Object.assign(newItem, { role: "", company: "", start: "", end: "", description: "" });
        break;
      case "education":
        Object.assign(newItem, { degree: "", school: "", end: "" });
        break;
      case "internships":
        Object.assign(newItem, { role: "", company: "", start: "", end: "", description: "" });
        break;
      case "certifications":
        Object.assign(newItem, { title: "", status: "Unverified" });
        break;
      case "hackathons":
        Object.assign(newItem, { name: "", position: "", year: "", projectLink: "" });
        break;
      default:
        break;
    }
    setResumeData({
      ...resumeData,
      [section]: [...(resumeData[section] || []), newItem],
    });
  };

  const removeItem = (section, id) => {
    setResumeData({
      ...resumeData,
      [section]: (resumeData[section] || []).filter((item) => item.id !== id),
    });
  };

  return (
    <>
      <form style={{ paddingBottom: 100 }}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Full Name"
          value={personalInfo.name || ""}
          onChange={(e) => updatePersonalInfo("name", e.target.value)}
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Headline"
          value={personalInfo.headline || ""}
          onChange={(e) => updatePersonalInfo("headline", e.target.value)}
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Email"
          value={personalInfo.email || ""}
          onChange={(e) => updatePersonalInfo("email", e.target.value)}
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Phone"
          value={personalInfo.phone || ""}
          onChange={(e) => updatePersonalInfo("phone", e.target.value)}
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Location"
          value={personalInfo.location || ""}
          onChange={(e) => updatePersonalInfo("location", e.target.value)}
        />

        <textarea
          style={textareaStyle}
          placeholder="Professional Summary"
          value={resumeData.summary || ""}
          onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
        />

        <input
          style={inputStyle}
          type="text"
          placeholder="Skills (comma separated)"
          value={resumeData.skills || ""}
          onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
        />

        <div style={sectionTitleStyle}>Experience</div>
        {experience.map((exp) => (
          <div key={exp.id} style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <input
              style={inputStyle}
              type="text"
              placeholder="Role / Position"
              value={exp.role}
              onChange={(e) => updateFieldInArray("experience", exp.id, "role", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => updateFieldInArray("experience", exp.id, "company", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Start Date"
              value={exp.start}
              onChange={(e) => updateFieldInArray("experience", exp.id, "start", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="End Date or Present"
              value={exp.end}
              onChange={(e) => updateFieldInArray("experience", exp.id, "end", e.target.value)}
            />
            <textarea
              style={textareaStyle}
              placeholder="Description (use new lines for bullet points)"
              rows={3}
              value={exp.description}
              onChange={(e) => updateFieldInArray("experience", exp.id, "description", e.target.value)}
            />
            <button type="button" style={removeButtonStyle} onClick={() => removeItem("experience", exp.id)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" style={addButtonStyle} onClick={() => addNewItem("experience")}>
          + Add Experience
        </button>

        <div style={sectionTitleStyle}>Education</div>
        {education.map((edu) => (
          <div key={edu.id} style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <input
              style={inputStyle}
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => updateFieldInArray("education", edu.id, "degree", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="School"
              value={edu.school}
              onChange={(e) => updateFieldInArray("education", edu.id, "school", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="End Year"
              value={edu.end}
              onChange={(e) => updateFieldInArray("education", edu.id, "end", e.target.value)}
            />
            <button type="button" style={removeButtonStyle} onClick={() => removeItem("education", edu.id)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" style={addButtonStyle} onClick={() => addNewItem("education")}>
          + Add Education
        </button>

        <div style={sectionTitleStyle}>Internships</div>
        {internships.map((item) => (
          <div key={item.id} style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <input
              style={inputStyle}
              type="text"
              placeholder="Role"
              value={item.role}
              onChange={(e) => updateFieldInArray("internships", item.id, "role", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Company"
              value={item.company}
              onChange={(e) => updateFieldInArray("internships", item.id, "company", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Start Date"
              value={item.start}
              onChange={(e) => updateFieldInArray("internships", item.id, "start", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="End Date or Present"
              value={item.end}
              onChange={(e) => updateFieldInArray("internships", item.id, "end", e.target.value)}
            />
            <textarea
              style={textareaStyle}
              placeholder="Description (use new lines for bullet points)"
              rows={3}
              value={item.description}
              onChange={(e) => updateFieldInArray("internships", item.id, "description", e.target.value)}
            />
            <button type="button" style={removeButtonStyle} onClick={() => removeItem("internships", item.id)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" style={addButtonStyle} onClick={() => addNewItem("internships")}>
          + Add Internship
        </button>

        <div style={sectionTitleStyle}>Certifications</div>
        <div style={{ marginBottom: 20 }}>
          {certifications.map((cert, idx) => (
            <div
              key={cert.id || idx}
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
              <input
                style={{
                  ...inputStyle,
                  flex: 1,
                  marginBottom: 0,
                  marginRight: 10,
                  background: "transparent",
                  fontWeight: "600",
                  fontSize: "1.17rem",
                }}
                type="text"
                placeholder="Certification Title"
                value={cert.title || ""}
                onChange={(e) => updateFieldInArray("certifications", cert.id, "title", e.target.value)}
              />
              <select
                value={cert.status || "Unverified"}
                onChange={(e) => updateFieldInArray("certifications", cert.id, "status", e.target.value)}
                style={{
                  appearance: "none",
                  fontWeight: "700",
                  fontSize: "1rem",
                  padding: "3px 7px",
                  borderRadius: 7,
                  marginRight: 12,
                  border: "1px solid #cbd5e1"
                }}
              >
                <option value="Verified">Verified</option>
                <option value="Verifying">Verifying</option>
                <option value="Unverified">Unverified</option>
              </select>
              {getStatusBadge(cert.status)}
              <button
                type="button"
                style={{ ...removeButtonStyle, marginLeft: 18 }}
                onClick={() => removeItem("certifications", cert.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button type="button" style={addButtonStyle} onClick={() => addNewItem("certifications")}>
          + Add Certification
        </button>

        <div style={sectionTitleStyle}>Hackathons</div>
        {hackathons.map((hack) => (
          <div key={hack.id} style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 12, marginBottom: 12 }}>
            <input
              style={inputStyle}
              type="text"
              placeholder="Hackathon Name"
              value={hack.name}
              onChange={(e) => updateFieldInArray("hackathons", hack.id, "name", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Position / Award"
              value={hack.position}
              onChange={(e) => updateFieldInArray("hackathons", hack.id, "position", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Year"
              value={hack.year}
              onChange={(e) => updateFieldInArray("hackathons", hack.id, "year", e.target.value)}
            />
            <input
              style={inputStyle}
              type="text"
              placeholder="Project Link (optional)"
              value={hack.projectLink}
              onChange={(e) => updateFieldInArray("hackathons", hack.id, "projectLink", e.target.value)}
            />
            <button type="button" style={removeButtonStyle} onClick={() => removeItem("hackathons", hack.id)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" style={addButtonStyle} onClick={() => addNewItem("hackathons")}>
          + Add Hackathon
        </button>
      </form>

      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          backgroundColor: "#2563eb",
          padding: "14px 20px",
          boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.1)",
          display: "flex",
          justifyContent: "center",
          zIndex: 999,
        }}
      >
        <button
          type="button"
          onClick={onPreview}
          style={{
            backgroundColor: "white",
            color: "#2563eb",
            border: "none",
            borderRadius: 12,
            padding: "14px 40px",
            fontWeight: "700",
            fontSize: 18,
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(37, 99, 235, 0.4)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0e7ff")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
        >
          Preview Resume
        </button>
      </div>
    </>
  );
};

export default ResumeForm;
