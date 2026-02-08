const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // put your MySQL password
  database: "students",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database");
});

// -------------------- Routes -------------------- //

// 1️⃣ Get all students
app.get("/students", (req, res) => {
  const sql = "SELECT * FROM student_details";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error", err });
    res.json(results);
  });
});

// 2️⃣ Get single student
app.get("/students/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM student_details WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error", err });
    if (result.length === 0)
      return res.status(404).json({ message: "Student not found" });
    res.json(result[0]);
  });
});

// 3️⃣ Create student
app.post("/students", (req, res) => {
  const { name, email, age, gender } = req.body;
  const sql = "INSERT INTO student_details (name, email, age, gender) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, age, gender], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error", err });
    res.json({ message: "Student added successfully", id: result.insertId });
  });
});

// 4️⃣ Update student
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, age, gender } = req.body;
  const sql = "UPDATE student_details SET name = ?, email = ?, age = ?, gender = ? WHERE id = ?";
  db.query(sql, [name, email, age, gender, id], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error", err });
    res.json({ message: "Student updated successfully" });
  });
});

// 5️⃣ Delete student
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM student_details WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Server error", err });
    res.json({ message: "Student deleted successfully" });
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
