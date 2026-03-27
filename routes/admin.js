const express = require("express");
const router = express.Router();

// Dashboard
router.get("/dashboard", (req, res) => {
  res.render("admin/dashboard");
});

// Maintenance Menu
router.get("/maintenance", (req, res) => {
  res.render("admin/maintenance");
});


// ================= MEMBERSHIP =================

// Add Membership Page
router.get("/membership/add", (req, res) => {
  res.render("admin/add-membership");
});

// Handle Add Membership
router.post("/membership/add", (req, res) => {
  const { name, duration } = req.body;

  if (!name || !duration) {
    return res.send("❌ All fields required");
  }

  res.send("✅ Membership Added Successfully");
});


// Update Membership Page
router.get("/membership/update", (req, res) => {
  res.render("admin/update-membership");
});


// ================= BOOK =================

// Add Book
router.get("/book/add", (req, res) => {
  res.render("admin/add-book");
});

router.post("/book/add", (req, res) => {
  const { title, type, quantity } = req.body;

  if (!title || !type || !quantity) {
    return res.send("❌ All fields required");
  }

  res.send("✅ Book Added Successfully");
});


// Update Book
router.get("/book/update", (req, res) => {
  res.render("admin/update-book");
});


// ================= USER MANAGEMENT =================

// User Management Page
router.get("/user", (req, res) => {
  res.render("admin/user-management");
});

router.post("/user", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.send("❌ Name required");
  }

  res.send("✅ User Saved Successfully");
});

module.exports = router;