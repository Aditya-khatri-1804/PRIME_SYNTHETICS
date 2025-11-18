import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/register", { name, email, password });
      setMessage(res.data.message);
      setName(""); setEmail(""); setPassword("");

      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error occurred");
      if (err.response?.data?.message?.includes("already exists")) {
        setTimeout(() => navigate("/login"), 1500);
      }
    }
  };

  // ---------- INLINE STYLES ----------
  const pageStyle = {
    height: "100vh",
    background: "linear-gradient(135deg, #b93f3fff, #1a1a1a, #1baab1ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
  };

  const cardStyle = {
    width: "350px",
    padding: "35px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 0 30px rgba(0,0,0,0.5)",
    textAlign: "center",
    color: "#fff",
    transition: "0.3s",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(171, 46, 46, 0.5)",
    color: "#fff",
    outline: "none",
    marginTop: "10px",
    transition: "0.3s",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    background: "linear-gradient(90deg, #4facfe, #00f2fe)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    boxShadow: "0 0 15px #00f2fe",
    transition: "0.3s",
  };

  const handleMouseOver = (e) => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.boxShadow = "0 0 25px #00f2fe";
  };

  const handleMouseOut = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "0 0 15px #00f2fe";
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ marginBottom: "20px", textShadow: "0 0 10px #00f2fe" }}>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            style={inputStyle}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            style={inputStyle}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            style={inputStyle}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >
            Register
          </button>
        </form>
        {message && <p style={{ marginTop: "15px" }}>{message}</p>}
        <p style={{ marginTop: "10px" }}>
          Already registered? <Link to="/login" style={{ color: "#00f2fe" }}>Login here</Link>
        </p>
      </div>
    </div>
  );
}
  