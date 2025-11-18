import { Link } from "react-router-dom";
import "../styles/admindashboard.css";

export default function AdminDashboard() {
  return (
    <div
      className="admin-page"
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #3d0a0a, #5c1515, #7a1f1f)",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: 34,
          textAlign: "center",
          marginBottom: 40,
          textShadow: "0 0 10px rgba(255,255,255,0.4)",
        }}
      >
        Dashboard Overview
      </h1>

      <div
        className="admin-card-container"
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {/* USERS CARD */}
        <Link
          to="/admin/users"
          className="admin-link"
          style={{ textDecoration: "none" }}
        >
          <div
            className="admin-card"
            style={cardStyle}
          >
            <h2 style={titleStyle}>Manage Users</h2>
            <button style={btnStyle}>Open</button>
          </div>
        </Link>

        {/* PRODUCTS CARD */}
        <Link
          to="/admin/products"
          className="admin-link"
          style={{ textDecoration: "none" }}
        >
          <div
            className="admin-card"
            style={cardStyle}
          >
            <h2 style={titleStyle}>Manage Products</h2>
            <button style={btnStyle}>Open</button>
          </div>
        </Link>

        {/* FUTURE CARD EXAMPLE (optional) */}
        {/* <Link to="/admin/orders">
          <div style={cardStyle}>
            <h2 style={titleStyle}>Manage Orders</h2>
            <button style={btnStyle}>Open</button>
          </div>
        </Link> */}
      </div>
    </div>
  );
}

const cardStyle = {
  width: "260px",
  padding: "25px",
  borderRadius: "16px",
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  textAlign: "center",
  cursor: "pointer",
  boxShadow: "0 0 20px rgba(0,0,0,0.4)",
  transition: "0.3s",
};

const titleStyle = {
  marginBottom: "18px",
  fontSize: "22px",
  color: "white",
};

const btnStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  color: "white",
  fontWeight: "bold",
  background: "linear-gradient(90deg, #4facfe, #00f2fe)",
  boxShadow: "0 0 10px #00f2fe",
  transition: "0.3s",
};
