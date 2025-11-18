  const express = require("express");
  const mysql = require("mysql2");
  const cors = require("cors");
  require("dotenv").config();

  const app = express();
  app.use(cors());
  app.use(express.json());

  // ================= DATABASE CONNECTION =================
  const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "your_db_name",
  });

  db.connect((err) => {
    if (err) {
      console.error("❌ DB connection error:", err);
      return;
    }
    console.log("✅ Connected to MySQL database");
  });

  // ================= ADMIN LOGIN =================
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@gmail.com";
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({ success: true, admin: { email } });
    } else {
      return res.status(401).json({ success: false, message: "Invalid admin credentials" });
    }
  });

  // ================= USER AUTH =================
  app.post("/register", (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length > 0) return res.status(400).json({ message: "User already exists, please login." });

      db.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [name, email, password], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "User registered successfully", id: result.insertId });
      });
    });
  });

  app.post("/login", (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    db.query("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) return res.status(400).json({ message: "Invalid credentials" });

      const user = results[0];

      db.query(
        "INSERT INTO login_history (user_id, user_name, login_time) VALUES (?, ?, NOW())",
        [user.id, user.username],
        (err) => {
          if (err) console.error("❌ Error saving login history:", err);
        }
      );

      res.json({ message: "Login successful", user });
    });
  });

  // ================= USERS (CRUD) =================
  // GET all users
  app.get("/api/users", (req, res) => {
    db.query("SELECT id, username AS name, email, role FROM users", (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });

  // GET single user
  app.get("/api/users/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT id, username AS name, email, role FROM users WHERE id = ?", [id], (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) return res.status(404).json({ message: "User not found" });
      res.json(results[0]);
    });
  });

  // UPDATE user
  app.put("/api/users/:id", (req, res) => {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const fields = [];
    const values = [];

    if (name) { fields.push("username = ?"); values.push(name); }
    if (email) { fields.push("email = ?"); values.push(email); }
    if (password) { fields.push("password = ?"); values.push(password); }
    if (role) { fields.push("role = ?"); values.push(role); }

    if (fields.length === 0) return res.status(400).json({ message: "Nothing to update" });

    values.push(id);

    db.query(`UPDATE users SET ${fields.join(", ")} WHERE id = ?`, values, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
      res.json({ message: "User updated successfully" });
    });
  });

  // DELETE user
  app.delete("/api/users/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
      res.json({ message: "User deleted" });
    });
  });

  // ================= CATEGORY TREE =================
  app.get("/api/categories_tree", (req, res) => {
    const sql = "SELECT id, name, parent_id FROM product_categories";
    db.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: "DB error" });

      const map = {};
      results.forEach((cat) => {
        map[cat.id] = { id: cat.id, name: cat.name, parent_id: cat.parent_id, subcategories: [] };
      });
      const tree = [];
      results.forEach((cat) => {
        if (cat.parent_id && map[cat.parent_id]) map[cat.parent_id].subcategories.push(map[cat.id]);
        else tree.push(map[cat.id]);
      });
      res.json(tree);
    });
  });

  // ================= PRODUCTS =================
  app.get("/api/products", (req, res) => {
    const sql = `
      SELECT p.id, p.name AS product_name, p.description, p.price,
            pc.id AS subcategory_id, pc.name AS subcategory_name,
            parent.id AS main_category_id, parent.name AS main_category_name
      FROM products p
      LEFT JOIN product_categories pc ON p.category_id = pc.id
      LEFT JOIN product_categories parent ON pc.parent_id = parent.id
    `;
    db.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: "DB query failed" });
      res.json(results);
    });
  });

  // CREATE product
  app.post("/api/products", (req, res) => {
    const { name, description, price, subcategory_id } = req.body;
    if (!name || price == null || !subcategory_id)
      return res.status(400).json({ message: "Missing required fields" });

    const insert = "INSERT INTO products (category_id, name, description, price) VALUES (?, ?, ?, ?)";
    db.query(insert, [subcategory_id, name, description, price], (err, result) => {
      if (err) return res.status(500).json({ error: "DB insert failed" });

      const newId = result.insertId;
      const select = `
        SELECT p.id, p.name AS product_name, p.description, p.price,
              pc.id AS subcategory_id, pc.name AS subcategory_name,
              parent.id AS main_category_id, parent.name AS main_category_name
        FROM products p
        LEFT JOIN product_categories pc ON p.category_id = pc.id
        LEFT JOIN product_categories parent ON pc.parent_id = parent.id
        WHERE p.id = ?
      `;
      db.query(select, [newId], (err2, rows) => {
        if (err2) return res.status(500).json({ error: "DB query failed" });
        res.status(201).json(rows[0]);
      });
    });
  });

  // UPDATE product
  app.put("/api/products/:id", (req, res) => {
    const { id } = req.params;
    const { name, description, price, subcategory_id } = req.body;
    if (!name || price == null || !subcategory_id) return res.status(400).json({ message: "Missing required fields" });

    db.query(
      "UPDATE products SET category_id = ?, name = ?, description = ?, price = ? WHERE id = ?",
      [subcategory_id, name, description, price, id],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product updated" });
      }
    );
  });

  // DELETE product
  app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM products WHERE id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });
      res.json({ message: "Product deleted" });
    });
  });

  // ================= PAYMENT / ORDERS =================
  app.post("/api/create-order", (req, res) => {
    const { user_id, amount } = req.body;
    if (!amount) return res.status(400).json({ message: "Amount is required" });

    const paymentLink = `upi://pay?pa=yourupi@okicici&pn=YourShop&am=${amount}&cu=INR&tn=OrderPayment`;

    db.query(
      "INSERT INTO orders (user_id, amount, payment_link, status) VALUES (?, ?, ?, 'PENDING')",
      [user_id || null, amount, paymentLink],
      (err, result) => {
        if (err) return res.status(500).json({ message: "Failed to create order" });
        const orderId = result.insertId;
        res.json({ success: true, orderId, paymentLink });
      }
    );
  });

  app.post("/api/payment-webhook", (req, res) => {
    const { orderId, status } = req.body;
    if (!orderId) return res.status(400).json({ message: "Missing orderId" });

    if (status === "PAID") {
      db.query("UPDATE orders SET status='PAID', paid_at=NOW() WHERE id=?", [orderId], (err) => {
        if (err) return res.status(500).json({ message: "DB update failed" });
        res.json({ success: true });
      });
    } else {
      res.json({ success: false, message: "Status not PAID" });
    }
  });

  app.get("/api/order-status/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT status FROM orders WHERE id = ?", [id], (err, rows) => {
      if (err) return res.status(500).json({ message: "DB error" });
      if (rows.length === 0) return res.status(404).json({ message: "Order not found" });
      res.json(rows[0]);
    });
  });

  // ================= ROOT =================
  app.get("/", (req, res) => {
    res.send("🚀 Backend server is running successfully!");
  });

  // ================= START SERVER =================
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
