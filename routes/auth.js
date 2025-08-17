const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const db = require("../db"); // Ensure db.js is configured properly

// ===================== Admin Dashboard =====================
router.get("/dashboard", (req, res) => {
  res.render("admin/dashboard");
});

// ===================== Register New User =====================
router.post("/add-user", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    db.query(
      "INSERT INTO Users (name, email, passwordHash, role) VALUES (?, ?, ?, ?)",
      [name, email, passwordHash, role],
      (err, result) => {
        if (err) {
          console.error("Error inserting user:", err);
          return res.status(500).send("Database error");
        }
        console.log("✅ User inserted:", result);
        res.redirect("/admin/users");
      }
    );
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).send("Server error");
  }
});

// ===================== View All Users =====================
router.get("/users", (req, res) => {
  db.query("SELECT id, name, email, role FROM Users", (err, rows) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).send("Database error");
    }
    res.render("admin/users", { users: rows });
  });
});

// ===================== Delete User =====================
router.get("/delete-user/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Users WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).send("Database error");
    }
    res.redirect("/admin/users");
  });
});

// ===================== Update User Role =====================
router.post("/update-role/:id", (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  db.query("UPDATE Users SET role = ? WHERE id = ?", [role, id], (err, result) => {
    if (err) {
      console.error("Error updating role:", err);
      return res.status(500).send("Database error");
    }
    console.log("✅ Role updated:", result);
    res.redirect("/admin/users");
  });
});

module.exports = router;
