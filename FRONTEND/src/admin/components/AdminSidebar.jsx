import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
  const location = useLocation();

  const sidebarStyle = {
    width: "220px",
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    background: "#550f0fff",
    color: "#fff",
    paddingTop: "20px",
    paddingLeft: "10px",
    paddingRight: "10px",
    boxShadow: "2px 0px 10px rgba(164, 12, 12, 0.3)",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    margin: 0,
  };

  const linkBoxStyle = (active) => ({
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "8px",
    background: active ? "rgba(255, 255, 255, 0.15)" : "transparent",
    transition: "0.3s",
  });

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 500,
    display: "block",
  };

  return (
    <aside style={sidebarStyle}>
      <h3
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "20px",
          fontWeight: 600,
        }}
      >
        Admin Panel
      </h3>

      <nav>
        <ul style={listStyle}>
          {/* Dashboard */}
          <li style={linkBoxStyle(location.pathname === "/admin")}>
            <Link to="/admin" style={linkStyle}>Dashboard</Link>
          </li>

          {/* Users */}
          <li style={linkBoxStyle(location.pathname === "/admin/users")}>
            <Link to="/admin/users" style={linkStyle}>Users</Link>
          </li>

          {/* Products */}
          <li style={linkBoxStyle(location.pathname === "/admin/products")}>
            <Link to="/admin/products" style={linkStyle}>Products</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
