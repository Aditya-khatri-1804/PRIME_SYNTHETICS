import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/productside.css";

export default function ProductsAdmin() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        subcategory_id: ""
    });

    const COLORS = [
        "#ff7eb3", "#ff758c", "#ffca7a",
        "#8aff80", "#7ad0ff", "#a57aff",
        "#ff7af0", "#7affe8"
    ];

    const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

    const fetchProducts = async () => {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
    };

    const fetchCategories = async () => {
        const res = await axios.get("http://localhost:5000/api/categories_tree");
        setCategories(res.data || []);
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const openAddPopup = () => {
        setEditingId(null);
        setForm({ name: "", description: "", price: "", subcategory_id: "" });
        setShowModal(true);
    };

    const openEditPopup = (p) => {
        setEditingId(p.id);
        setForm({
            name: p.product_name,
            description: p.description,
            price: p.price,
            subcategory_id: p.subcategory_id
        });
        setShowModal(true);
    };

    const saveProduct = async () => {
        if (!form.name || !form.price || !form.subcategory_id) {
            return alert("All fields are required.");
        }

        if (editingId) {
            await axios.put(`http://localhost:5000/api/products/${editingId}`, {
                name: form.name,
                description: form.description,
                price: parseFloat(form.price),
                subcategory_id: form.subcategory_id,
            });
        } else {
            await axios.post("http://localhost:5000/api/products", {
                ...form,
                price: parseFloat(form.price),
            });
        }

        setShowModal(false);
        fetchProducts();
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
    };

    const flattenCategories = (tree) => {
        const arr = [];
        tree.forEach((main) => {
            if (main.subcategories?.length) {
                main.subcategories.forEach((sub) => {
                    arr.push({ id: sub.id, label: `${main.name} > ${sub.name}` });
                });
            } else {
                arr.push({ id: main.id, label: main.name });
            }
        });
        return arr;
    };

    return (
        <div
            style={{
                background: "linear-gradient(135deg, #3d0a0a, #5c1515, #7a1f1f)",
                padding: "30px",
                minHeight: "100vh",
                color: "white",
            }}
        >
            <h2 style={{ textAlign: "center", marginBottom: 20 }}>
                Products Management Panel
            </h2>

            {/* Add Button */}
            <div style={{ textAlign: "center", marginBottom: 20 }}>
                <button
                    onClick={openAddPopup}
                    style={{
                        background: "linear-gradient(90deg, #4facfe, #00f2fe)",
                        padding: "12px 25px",
                        border: "none",
                        fontSize: "16px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        color: "white",
                        fontWeight: "bold",
                        boxShadow: "0 0 10px #00f2fe",
                    }}
                >
                    + Add New Product
                </button>
            </div>

            {/* Product Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: "20px",
                }}
            >
                {products.map((p) => (
                    <div
                        key={p.id}
                        style={{
                            background: "rgba(255, 255, 255, 0.09)",
                            padding: "18px",
                            borderRadius: "14px",
                            backdropFilter: "blur(7px)",
                            boxShadow: "0 0 20px rgba(0,0,0,0.4)",
                            borderTop: `5px solid ${randomColor()}`,
                        }}
                    >
                        <h3>{p.product_name}</h3>
                        <p style={{ color: "#ccc" }}>{p.description}</p>

                        <h4 style={{ color: "#8aff80", marginTop: 5 }}>
                            ₹ {p.price}
                        </h4>

                        <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                            <button
                                onClick={() => openEditPopup(p)}
                                style={{
                                    flex: 1,
                                    background: "#4caf50",
                                    borderRadius: "8px",
                                    padding: "8px",
                                    cursor: "pointer",
                                    color: "white",
                                    border: "none",
                                }}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(p.id)}
                                style={{
                                    flex: 1,
                                    background: "#e63946",
                                    borderRadius: "8px",
                                    padding: "8px",
                                    cursor: "pointer",
                                    color: "white",
                                    border: "none",
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* POPUP Modal */}
            {showModal && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(4px)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 999,
                    }}
                >
                    <div
                        style={{
                            width: "420px",
                            background: "rgba(255,255,255,0.1)",
                            padding: "25px",
                            borderRadius: "14px",
                            boxShadow: "0 0 25px rgba(255,255,255,0.2)",
                            backdropFilter: "blur(10px)",
                        }}
                    >
                        <h3 style={{ marginBottom: 15, textAlign: "center" }}>
                            {editingId ? "Edit Product" : "Add Product"}
                        </h3>

                        <input
                            placeholder="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            style={inputStyle}
                        />

                        <input
                            placeholder="Description"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            style={inputStyle}
                        />

                        <input
                            placeholder="Price"
                            value={form.price}
                            onChange={(e) => setForm({ ...form, price: e.target.value })}
                            style={inputStyle}
                        />

                        <select
                            value={form.subcategory_id}
                            onChange={(e) =>
                                setForm({ ...form, subcategory_id: e.target.value })
                            }
                            style={inputStyle}
                        >
                            <option value="">Select Category</option>
                            {flattenCategories(categories).map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.label}
                                </option>
                            ))}
                        </select>

                        <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
                            <button
                                onClick={saveProduct}
                                style={saveBtn}
                            >
                                Save
                            </button>

                            <button
                                onClick={() => setShowModal(false)}
                                style={cancelBtn}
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

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #555",
    background: "rgba(0,0,0,0.4)",
    color: "white",
};

const saveBtn = {
    flex: 1,
    background: "linear-gradient(90deg, #36d1dc, #5b86e5)",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontWeight: "bold",
};

const cancelBtn = {
    flex: 1,
    background: "#444",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    color: "white",
    fontWeight: "bold",
};
