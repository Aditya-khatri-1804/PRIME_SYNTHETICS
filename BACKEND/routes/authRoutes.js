// import express from "express";
// import db from "../db.js";

// const router = express.Router();



// // 🔹 Register
// router.post("/register", (req, res) => {
//   const { username, password } = req.body;
//   const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
//   db.query(sql, [username, password], (err) => {
//     if (err) return res.status(500).json({ error: err });
//     res.json({ message: "User registered successfully" });
//   });
// });

// // 🔹 Login + save login history
// router.post("/login", (req, res) => {
//   const { username, password } = req.body;
//   const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
//   db.query(sql, [username, password], (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

//     const user = results[0];
//     const logSql = "INSERT INTO login_history (user_id, username, login_time) VALUES (?, ?, NOW())";
//     db.query(logSql, [user.id, user.username], () => {});
    
//     res.json({ message: "Login successful", user });
//   });
// });

// // 🔹 Fetch Login History
// router.get("/login-history", (req, res) => {
//   db.query("SELECT * FROM login_history ORDER BY login_time DESC", (err, results) => {
//     if (err) return res.status(500).json(err);
//     res.json(results);
//   });
// });

// // // router.post("/inquiries", (req, res) => {
// // //   const { fullName, phoneNumber, email, message, userId, username } = req.body;

// // //   if (!fullName || !phoneNumber || !email || !message) {
// // //     return res.status(400).json({ error: "Missing required fields" });
// // //   }

// // // const sql = `
// // //   INSERT INTO inquiries (username, fullName, phoneNumber, email, message, securityCode)
// // //   VALUES (?, ?, ?, ?, ?, ?)
// // // `;

// // //   db.query(sql, [fullName, phoneNumber, email, message,username], (err, result) => {
// // //     if (err) {
// // //       console.error("Inquiry Error:", err);
// // //       return res.status(500).json({ error: "Failed to save inquiry" });
// // //     }

// // //     res.status(200).json({ message: "Inquiry submitted successfully" });
// // //   });
// // // });
// // router.post("/inquiries", (req, res) => {
// //   const { fullName, phoneNumber, email, message, username, securityCode } = req.body;

// //   if (!fullName || !phoneNumber || !email || !message || !securityCode) {
// //     return res.status(400).json({ error: "Missing required fields" });
// //   }

// //   const sql = `
// //     INSERT INTO inquiries (username, fullName, phoneNumber, email, message, securityCode)
// //     VALUES (?, ?, ?, ?, ?, ?)
// //   `;

// //   db.query(sql, [username, fullName, phoneNumber, email, message, securityCode], (err, result) => {
// //     if (err) {
// //       console.error("Inquiry Error:", err);
// //       return res.status(500).json({ error: "Failed to save inquiry" });
// //     }

// //     res.status(200).json({ message: "Inquiry submitted successfully" });
// //   });
// // });


// // 🔹 Fetch all inquiries
// // router.get("/inquiries", (req, res) => {
// //   const sql = "SELECT * FROM inquiries ORDER BY createdAt DESC";
// //   db.query(sql, (err, results) => {
// //     if (err) {
// //       console.error("Fetch Inquiries Error:", err);
// //       return res.status(500).json({ error: "Failed to fetch inquiries" });
// //     }
// //     res.json(results);
// //   });
// // });
const express = require("express");
const router = express.Router();
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// ✅ Database Connection
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ================== GET user by ID ==================
router.get("/users/:id", (req, res) => {
  const userId = req.params.id;
  const sql = "SELECT id, username, email FROM users WHERE id = ?";

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ DB Fetch Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ Fetched user data:", results[0]);
    res.json(results[0]);
  });
});

// ================== UPDATE user by ID ==================
router.put("/users/:id", async (req, res) => {
  const userId = req.params.id;
  const { email, password } = req.body;

  if (!email || email.trim() === "") {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    let sql;
    let values;

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      sql = "UPDATE users SET email = ?, password = ? WHERE id = ?";
      values = [email, hashedPassword, userId];
    } else {
      sql = "UPDATE users SET email = ? WHERE id = ?";
      values = [email, userId];
    }

    db.query(sql, values, (err, result) => {
      if (err) {
        console.error("❌ DB Update Error:", err);
        return res.status(500).json({ error: "Database error" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      console.log("✅ Update successful:", result);
      res.json({ message: "Profile updated successfully" });
    });
  } catch (error) {
    console.error("❌ Error in update:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
