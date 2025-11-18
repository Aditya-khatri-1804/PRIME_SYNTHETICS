import { useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin/login");
  };

  const navbarStyle = {
    padding: "15px 25px",
    background: "#1f1f1f",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "fixed",
    top: 0,
    left: "220px", // sidebar width
    right: 0,
    height: "60px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    zIndex: 999,
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "600",
    letterSpacing: "0.5px",
  };

  const logoutBtn = {
    padding: "8px 15px",
    background: "#e74c3c",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <nav style={navbarStyle}>
      <span style={titleStyle}>Admin Panel</span>

      <button
        onClick={handleLogout}
        style={logoutBtn}
        onMouseOver={(e) => (e.target.style.background = "#c0392b")}
        onMouseOut={(e) => (e.target.style.background = "#e74c3c")}
      >
        Logout
      </button>
    </nav>
  );
}
