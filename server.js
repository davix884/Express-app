const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;


// MIDDLEWARE


// parse JSON
app.use(express.json());

// custom logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// serve static files
app.use(express.static(path.join(__dirname, "public")));


// ROUTES


// HOME ROUTE
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});


// POST USER
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Missing name or email"
    });
  }

  res.json({
    message: `Hello, ${name}!`
  });
});


// GET USER BY ID
app.get("/user/:id", (req, res) => {
  const id = req.params.id;

  res.json({
    message: `User ${id} profile`
  });
});

// SERVER

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});