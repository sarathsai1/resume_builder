const Header = ({ user, onLogin, onLogout }) => (
  <header
    style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      backgroundColor: "#ffffff", // White background
      boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)", // subtle blue shadow
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    }}
  >
    <div style={{ fontWeight: "bold", fontSize: 24, color: "#2563eb" /* Blue */ }}>
      Career Ecosystem
    </div>
    <div>
      {user ? (
        <>
          <span style={{ marginRight: 20, fontSize: 16, color: "#333" }}>
            Hello, <strong style={{ color: "#ff6600" /* Orange */ }}>{user.name}</strong>
          </span>
          <button
            onClick={onLogout}
            style={{
              backgroundColor: "#ff6600", // Orange button
              border: "none",
              borderRadius: 8,
              padding: "8px 16px",
              color: "white",
              fontWeight: "700",
              fontSize: 14,
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#cc5200")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ff6600")}
          >
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={onLogin}
          style={{
            backgroundColor: "#2563eb", // Blue button
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            color: "white",
            fontWeight: "700",
            fontSize: 14,
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
        >
          Sign in
        </button>
      )}
    </div>
  </header>
);

export default Header;
