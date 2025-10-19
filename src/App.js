import React, { useState } from "react";
import Header from "./components/Header";
import SideNav from "./components/SideNav";
import Dashboard from "./pages/Dashboard";
import Internships from "./pages/Internships";
import Hackathons from "./pages/Hackathons";
import Courses from "./pages/Courses";
import Resume from "./pages/Resume";
import ResumePreview from "./components/ResumePreview";
import illustrationURL from "./assects/courses/download.png"; // Local asset import

function ModernLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) onLogin(email);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #e0f2fe 30%, #a6e3e9 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: 24,
          boxShadow: "0 12px 36px 0 rgba(0,0,0,0.09)",
          display: "flex",
          width: 960,
          minHeight: 440,
          overflow: "hidden"
        }}
      >
        {/* LEFT: Login Form */}
        <div
          style={{
            flex: 1,
            padding: "54px 42px 54px 52px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center"
          }}
        >
          <nav style={{ marginBottom: 32, display: "flex", gap: 36, fontSize: 18 }}>
            <span style={{
              color: "#209095",
              fontWeight: 700,
              borderBottom: "2.2px solid #209095",
              paddingBottom: 4
            }}>Login</span>
            <span style={{ color: "#d1d5db" }}>Sign up</span>
          </nav>
          <form onSubmit={handleSubmit}>
            <input
              style={{
                width: "100%",
                padding: "15px",
                fontSize: "1.08rem",
                borderRadius: 32,
                border: "1.5px solid #e0e7ef",
                outline: "none",
                background: "#f6fcfe",
                marginBottom: 13
              }}
              placeholder="Email or phone number"
              value={email}
              onChange={e => setEmail(e.target.value)}
              type="email"
              autoComplete="username"
            />
            <input
              style={{
                width: "100%",
                padding: "15px",
                fontSize: "1.08rem",
                borderRadius: 32,
                border: "1.5px solid #e0e7ef",
                outline: "none",
                background: "#f6fcfe",
                marginBottom: 19
              }}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
            />
            <div style={{ marginBottom: 22 }}>
              <a
                href="#"
                style={{ color: "#209095", fontSize: 15, textDecoration: "none" }}
              >Forgot your password?</a>
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: 33,
                background: "linear-gradient(90deg, #31c7db, #23ada2)",
                color: "white",
                fontWeight: 700,
                fontSize: "1.13rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 26px #dafff8",
                marginTop: 7,
                transition: "background 0.3s"
              }}
            >Login</button>
          </form>
        </div>
        {/* RIGHT: Illustration, Heading, Message */}
        <div
          style={{
            flex: 1.05,
            background: "linear-gradient(120deg, #b2f6e5 10%, #41bfc8 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "28px 18px"
          }}
        >
          <h1
            style={{
              fontSize: "2.14rem",
              fontWeight: 900,
              color: "#209095",
              letterSpacing: "0.5px",
              marginBottom: "16px",
              textAlign: "center"
            }}
          >
            Resume Building & Career Ecosystem
          </h1>
          <p
            style={{
              fontSize: "1.08rem",
              color: "#227c8b",
              marginBottom: "30px",
              textAlign: "center",
              maxWidth: 350,
              fontWeight: 600
            }}
          >
            Empower your professional journey.<br />
            Build a resume, track skills, and get noticed!
          </p>
          <img
            src={illustrationURL}
            alt="Laptop Illustration"
            style={{
              width: "55%",
              minWidth: 140,
              minHeight: 100,
              objectFit: "contain",
              filter: "drop-shadow(0 5px 18px #7bffd8cc)"
            }}
          />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [selection, setSelection] = useState("Dashboard");

  const login = () => {
    setUser({ name: "Jane Doe" });
  };

  const logout = () => setUser(null);

  const goToPreview = () => setSelection("ResumePreview");
  const backToResume = () => setSelection("Resume");

  if (!user) {
    return <ModernLogin onLogin={login} />;
  }

  return (
    <>
      <Header user={user} onLogout={logout} />
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          backgroundColor: "#f0f4f8"
        }}
      >
        <SideNav
          active={selection}
          onSelect={setSelection}
          style={{ boxShadow: "2px 0 20px rgba(0, 0, 0, 0.06)" }}
        />
        <main
          style={{
            flexGrow: 1,
            minWidth: 0,
            overflowX: "hidden",
            padding: "32px",
            backgroundColor: "white",
            borderRadius: "12px",
            margin: "20px",
            boxShadow: "0 6px 25px rgba(0, 0, 0, 0.1)",
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto"
          }}
        >
          {selection === "Dashboard" && <Dashboard />}
          {selection === "Internships" && <Internships />}
          {selection === "Hackathons" && <Hackathons />}
          {selection === "Courses" && <Courses />}
          {selection === "Resume" && <Resume onPreview={goToPreview} />}
          {selection === "ResumePreview" && <ResumePreview onBack={backToResume} />}
        </main>
      </div>
    </>
  );
}

export default App;
