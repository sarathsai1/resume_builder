import React from "react";

const SideNav = ({ active, onSelect }) => {
  const items = ["Dashboard", "Internships", "Hackathons", "Courses", "Resume"];

  return (
    <nav
      style={{
        width: 150,
        flexShrink: 0,
        height: "calc(100vh - 64px)",
        overflowY: "auto",
        position: "sticky",
        top: 64,
        backgroundColor: "#0f172a", // Dark navy blue base
        paddingTop: 20,
        boxSizing: "border-box",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        boxShadow: "2px 0 12px rgba(255, 102, 0, 0.3)", // subtle orange glow
        color: "#cbd5e1", // Light blue-gray text
      }}
    >
      {items.map((item) => {
        const isActive = active === item;
        return (
          <div
            key={item}
            onClick={() => onSelect(item)}
            style={{
              padding: "18px 18px",
              cursor: "pointer",
              backgroundColor: isActive ? "#ff6600" : "transparent", // bright orange for active
              color: isActive ? "white" : "#cbd5e1", // white for active, light text otherwise
              fontWeight: isActive ? "700" : "500",
              borderRadius: "0 9999px 9999px 0", // pill shape on right side
              marginBottom: 8,
              userSelect: "none",
              transition: "all 0.25s ease",
              boxShadow: isActive ? "0 0 12px #ff6600" : "none",
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = "#2563eb"; // bright blue hover
                e.currentTarget.style.color = "white";
                e.currentTarget.style.boxShadow = "0 0 10px #2563eb";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#cbd5e1";
                e.currentTarget.style.boxShadow = "none";
              }
            }}
          >
            {item}
          </div>
        );
      })}
    </nav>
  );
};

export default SideNav;
