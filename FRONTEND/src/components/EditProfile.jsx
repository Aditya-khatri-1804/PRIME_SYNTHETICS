
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EditProfile({ onClose }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [username, setUsername] = useState("");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${userId}`);
        setUsername(res.data.name || "User"); // <-- changed here
        setFormData({
          email: res.data.email || "",
          password: "",
        });
      } catch (error) {
        console.error(error);
      }
    };

    if (userId) fetchUserData();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { email: formData.email, name: username }; // <-- send `name` too
      if (formData.password && formData.password.trim() !== "") {
        payload.password = formData.password;
      }
      await axios.put(`http://localhost:5000/api/users/${userId}`, payload);
      alert("Profile updated successfully!");
      onClose();
    } catch (error) {
      console.error(error);
      alert("Error updating profile");
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={{ marginBottom: "12px" }}>{username || "Loading..."}</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Create new Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <div style={styles.buttons}>
          <button type="submit" style={styles.saveBtn}>
            Save
          </button>
          <button type="button" style={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    width: "260px",
    boxSizing: "border-box",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
  },
  saveBtn: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    flex: 1,
    marginRight: "8px",
  },
  cancelBtn: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    flex: 1,
  },
};
