require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");
 // <-- fix: load .env

const app = express();
app.use(cors());
app.use(express.json());

// Get all books
app.get("/books", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM books");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Add a book
app.post("/books", async (req, res) => {
  try {
    const { title, author, price } = req.body;
    const result = await pool.query(
      "INSERT INTO books (title, author, price) VALUES ($1, $2, $3) RETURNING *",
      [title, author, price]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));