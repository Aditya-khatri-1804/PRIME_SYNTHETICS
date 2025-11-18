import { useNavigate } from "react-router-dom";

export default function AdminHeader() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("adminEmail");
    navigate("/admin-login");
  };

  return (
    <header
      style={{
        height: 60,
        background: "#7f220bff",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",   // 👉 SAB RIGHT SIDE ME
        padding: "0 20px",
        top: 0,
        left: 200,
        right: 0,
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
        }}
      >
        {/* Welcome Text */}
        <span style={{ fontSize: 15, fontWeight: 500, opacity: 0.9 }}>
          Welcome, Admin
        </span>

        {/* Logout Button */}
        <button
          onClick={logout}
          style={{
            background: "#ff4d4d",
            color: "#fff",
            border: "none",
            padding: "6px 14px",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#e04343")}
          onMouseOut={(e) => (e.target.style.background = "#ff4d4d")}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
