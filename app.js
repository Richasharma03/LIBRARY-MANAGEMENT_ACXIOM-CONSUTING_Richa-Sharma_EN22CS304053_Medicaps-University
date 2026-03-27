const express = require("express");
const path = require("path");

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/auth", require("./routes/auth"));
app.use("/admin", require("./routes/admin"));
app.use("/transaction", require("./routes/transaction"));
app.use("/reports", require("./routes/reports"));
app.use("/user", require("./routes/user"));

app.get("/", (req, res) => {
  res.redirect("/auth/login");
});


app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});