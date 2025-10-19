import React, { createContext, useReducer, useContext } from "react";

const ResumeContext = createContext();

const initialState = {
  personalInfo: {},
  experience: [],
  education: [],
  internships: [],
  hackathons: [],
  certifications: [],
  skills: ""
};

function resumeReducer(state, action) {
  switch (action.type) {
    case "SET_RESUME":
      return { ...state, ...action.payload };
    // Additional reducers as needed for updates
    default:
      return state;
  }
}

export const ResumeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  return (
    <ResumeContext.Provider value={{ state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
