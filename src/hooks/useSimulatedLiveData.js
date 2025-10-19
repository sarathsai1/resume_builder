import { useState, useEffect } from "react";

function useSimulatedLiveData() {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: "Jane Doe",
      headline: "Full Stack Developer",
      email: "jane@example.com",
      phone: "+1 555 555 5555",
      location: "San Francisco, CA",
    },
    internships: [],
    hackathons: [],
    courses: [],
    certifications: [],
    skills: ""
  });

  useEffect(() => {
    setTimeout(() => {
      setResumeData(prev => ({
        ...prev,
        internships: [
          ...prev.internships,
          {
            id: Date.now(),
            role: "Intern Developer",
            company: "XYZ Corp",
            start: "Jun 2025",
            end: "Aug 2025",
            description: "Built React apps and REST APIs."
          }
        ],
        certifications: [
          ...prev.certifications,
          {
            id: Date.now(),
            title: "React Fundamentals Certification",
            verifiedLink: "https://example.com/verify/react-fundamentals"
          }
        ],
        hackathons: [
          ...prev.hackathons,
          {
            id: Date.now(),
            name: "Global Hackathon 2025",
            position: "Winner",
            year: "2025",
            projectLink: "https://github.com/janedoe/global-hackathon"
          }
        ],
        skills: "React, JavaScript, Node.js, HTML, CSS"
      }));
    }, 5000);
  }, []);

  return [resumeData, setResumeData];
}

export default useSimulatedLiveData;
