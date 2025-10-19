import React, { useState } from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

const Resume = () => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: "",
      headline: "",
      email: "",
      phone: "",
      location: "",
    },
    summary: "",
    experience: [],
    education: [],
    internships: [],
    hackathons: [],
    certifications: [],
    skills: ""
  });

  const [isPreview, setIsPreview] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      {isPreview ? (
        <>
          <button 
            onClick={() => setIsPreview(false)} 
            style={{ marginBottom: 20, cursor: "pointer" }}
          >
            ← Back to Edit
          </button>
          <ResumePreview resumeData={resumeData} />
        </>
      ) : (
        <>
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
          
        </>
      )}
    </div>
  );
};

export default Resume;
