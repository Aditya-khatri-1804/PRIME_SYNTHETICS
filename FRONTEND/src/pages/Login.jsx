import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("login");
    if (isLoggedIn === "true") {
      navigate("/home");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", { email, password });

      if (res.data.message === "Login successful") {
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("login", "true");
        setMessage("✅ Login successful!");

        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } else {
        setMessage("❌ Login failed. Please check credentials.");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Error occurred");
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
        
        <h2 style={{ marginBottom: "20px", textShadow: "0 0 10px #00f2fe" }}> User Login</h2>
      
        <form onSubmit={handleLogin}>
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
            Login
          </button>
        </form>
        {message && <p style={{ marginTop: "15px" }}>{message}</p>}
      </div>
    </div>
  );
}
