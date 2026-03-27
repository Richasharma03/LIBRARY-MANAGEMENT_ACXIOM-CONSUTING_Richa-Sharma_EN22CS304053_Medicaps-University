const express = require("express");
const router = express.Router();


router.get("/login", (req, res) => {
  res.render("auth/login");
});


router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "adm" && password === "adm") {
    return res.redirect("/admin/dashboard");
  }

  if (username === "user" && password === "user") {
    return res.redirect("/user/dashboard");
  }

  res.send("❌ Invalid Credentials");
});


router.get("/logout", (req, res) => {
  res.send("✅ Logged out successfully");
});

module.exports = router;