const express = require("express");
const router = express.Router();

// Reports Home
router.get("/", (req, res) => {
  res.render("reports/index");
});

// Master Books
router.get("/books", (req, res) => {
  const books = [
    { name: "Book A", author: "Author 1", status: "Available" },
    { name: "Book B", author: "Author 2", status: "Issued" }
  ];

  res.render("reports/books", { books });
});

// Master Movies
router.get("/movies", (req, res) => {
  const movies = [
    { name: "Movie A", director: "Director 1" },
    { name: "Movie B", director: "Director 2" }
  ];

  res.render("reports/movies", { movies });
});

// Membership Report
router.get("/memberships", (req, res) => {
  const members = [
    { id: "M001", name: "Pankaj", status: "Active" },
    { id: "M002", name: "Rahul", status: "Inactive" }
  ];

  res.render("reports/memberships", { members });
});

// Active Issues
router.get("/issues", (req, res) => {
  const issues = [
    { book: "Book A", user: "Pankaj", returnDate: "2026-04-01" }
  ];

  res.render("reports/issues", { issues });
});

// Overdue Returns
router.get("/overdue", (req, res) => {
  const overdue = [
    { book: "Book B", user: "Rahul", delay: "5 days" }
  ];

  res.render("reports/overdue", { overdue });
});

// Issue Requests
router.get("/requests", (req, res) => {
  const requests = [
    { book: "Book C", user: "Amit" }
  ];

  res.render("reports/requests", { requests });
});

module.exports = router;