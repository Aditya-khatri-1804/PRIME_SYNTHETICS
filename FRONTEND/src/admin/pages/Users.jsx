import { useEffect, useState } from "react";
import axios from "axios";

export default function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingUser, setEditingUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      alert("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => setForm({ name: "", email: "" });

  const handleAdd = async () => {
    if (!form.name || !form.email) return alert("All fields required");
    await axios.post("http://localhost:5000/api/users", form);
    resetForm();
    fetchUsers();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email });
    setShowModal(true);
  };

  const saveEdit = async () => {
    await axios.put(`http://localhost:5000/api/users/${editingUser.id}`, form);
    setShowModal(false);
    setEditingUser(null);
    resetForm();
    fetchUsers();
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #2a0404, #4b0d0d, #6b1a1a)",
        color: "white",
      }}
    >
      <h2 style={{ textAlign: "center", fontSize: 34, marginBottom: 30, fontWeight: "700" }}>
        👤 Users Management Panel
      </h2>

      {/* Add User Card */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          padding: 25,
          borderRadius: 16,
          marginBottom: 35,
          maxWidth: 500,
          marginInline: "auto",
          boxShadow: "0 0 25px rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <h3 style={{ marginBottom: 15, letterSpacing: 1 }}>➕ Add New User</h3>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{
            width: "100%",
            padding: 14,
            marginBottom: 12,
            borderRadius: 10,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
          }}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{
            width: "100%",
            padding: 14,
            marginBottom: 15,
            borderRadius: 10,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
          }}
        />

        <button
          onClick={handleAdd}
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            background: "linear-gradient(135deg, #ffb347, #ffcc33)", // golden orange
            color: "#2a0404",
            letterSpacing: 1,
          }}
        >
          ADD USER
        </button>
      </div>

      {/* User Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 25,
        }}
      >
        {users.map((u) => (
          <div
            key={u.id}
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(12px)",
              padding: 20,
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 0 15px rgba(0,0,0,0.5)",
            }}
          >
            {/* User Avatar */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ff4d79, #cc0033)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "700",
                  fontSize: 18,
                }}
              >
                {u.name[0].toUpperCase()}
              </div>

              <div>
                <div style={{ fontSize: 17, fontWeight: "600" }}>{u.name}</div>
                <div style={{ fontSize: 13, opacity: 0.8 }}>{u.email}</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => openEditModal(u)}
                style={{
                  flex: 1,
                  padding: 8,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, #d7ff00, #a4ff39)", // soft neon yellow-green
                  color: "#222",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "700",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(u.id)}
                style={{
                  flex: 1,
                  padding: 8,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, #ff0033, #ff1a4d)", // neon red
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "700",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(15px)",
              padding: 30,
              borderRadius: 16,
              width: 420,
              boxShadow: "0 0 20px rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "white",
            }}
          >
            <h3 style={{ marginBottom: 20, fontWeight: "700" }}>Edit User</h3>

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{
                width: "100%",
                padding: 12,
                marginBottom: 12,
                borderRadius: 10,
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "white",
              }}
            />

            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{
                width: "100%",
                padding: 12,
                marginBottom: 20,
                borderRadius: 10,
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "white",
              }}
            />

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={saveEdit}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #ffb347, #ffcc33)", // gold
                  padding: 12,
                  border: 0,
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: "700",
                  color: "#2a0404",
                }}
              >
                Save
              </button>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.2)",
                  padding: 12,
                  border: 0,
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: "700",
                  color: "white",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
