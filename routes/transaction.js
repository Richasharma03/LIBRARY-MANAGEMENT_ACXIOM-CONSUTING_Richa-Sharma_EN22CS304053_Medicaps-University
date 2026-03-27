const express = require("express");
const router = express.Router();

// Transactions Home
router.get("/", (req, res) => {
  res.render("transaction/index");
});

// Book Search Page
router.get("/search", (req, res) => {
  res.render("transaction/search");
});

// Handle Search Result
router.post("/search", (req, res) => {
  const { bookName, author } = req.body;

  if (!bookName && !author) {
    return res.send("❌ Please enter Book Name or Author");
  }

  // Dummy data (later DB se aayega)
  const books = [
    { name: "A", author: "Author 1", serial: "101", available: "Y" },
    { name: "B", author: "Author 2", serial: "102", available: "Y" },
    { name: "C", author: "Author 3", serial: "103", available: "N" }
  ];

  res.render("transaction/search-result", { books });
});


// Issue Book Page
router.get("/issue", (req, res) => {
  res.render("transaction/issue");
});

// Handle Issue Form
router.post("/issue", (req, res) => {
  const { bookName, author, issueDate, returnDate } = req.body;

  if (!bookName || !author || !issueDate || !returnDate) {
    return res.send("❌ All fields are required");
  }

  const today = new Date().toISOString().split("T")[0];

  if (issueDate < today) {
    return res.send("❌ Issue date cannot be less than today");
  }

  // Success
  res.send("✅ Book Issued Successfully");
});


// Return Book Page
router.get("/return", (req, res) => {
  res.render("transaction/return");
});

// Handle Return
router.post("/return", (req, res) => {
  const { bookName, author, serialNo, issueDate, returnDate } = req.body;

  if (!bookName || !author || !serialNo || !issueDate || !returnDate) {
    return res.send("❌ All fields are required");
  }

  // Redirect to Fine Page
  res.redirect("/transaction/fine");
});

// Fine Page
router.get("/fine", (req, res) => {
  res.render("transaction/fine", {
    fine: 20 // dummy fine (later calculate)
  });
});

// Handle Fine Payment
router.post("/fine", (req, res) => {
  const { finePaid } = req.body;

  if (!finePaid) {
    return res.send("❌ Please confirm fine payment");
  }

  res.send("✅ Transaction completed successfully");
});

module.exports = router;

