const Student = require("../model/Student");
const db = require("../config/db");

// ========================================
// Get All Students (no pagination)
// ========================================
exports.getAll = (req, res) => {
  const search = req.query.search || "";

  if (search) {
    // If user wants to search by name
    Student.searchByName(search, (err, results) => {
      if (err) {
        console.error("❌ Error searching students:", err);
        return res.status(500).json({ success: false, message: "Database error" });
      }
      res.json({ success: true, data: results });
    });
  } else {
    // Otherwise, fetch all students
    Student.getAll((err, results) => {
      if (err) {
        console.error("❌ Error fetching students:", err);
        return res.status(500).json({ success: false, message: "Database error" });
      }
      res.json({ success: true, data: results });
    });
  }
};

// ========================================
// Get Single Student by ID
// ========================================
exports.getById = (req, res) => {
  const id = req.params.id;
  Student.getById(id, (err, result) => {
    if (err) {
      console.error("❌ Error fetching student:", err);
      return res.status(500).json({ success: false, message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, data: result[0] });
  });
};

// ========================================
// Create New Student
// ========================================
exports.create = (req, res) => {
  const { name, email, grade } = req.body;

  if (!name || !email || !grade) {
    return res.status(400).json({
      success: false,
      message: "All fields (name, email, grade) are required",
    });
  }

  const newStudent = { name, email, grade };

  Student.create(newStudent, (err, result) => {
    if (err) {
      console.error("❌ Error creating student:", err);
      return res.status(500).json({ success: false, message: "Failed to create student" });
    }

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      id: result.insertId,
    });
  });
};

// ========================================
// Update Student by ID
// ========================================
exports.update = (req, res) => {
  const id = req.params.id;
  const { name, email, grade } = req.body;

  if (!name || !email || !grade) {
    return res.status(400).json({
      success: false,
      message: "All fields (name, email, grade) are required",
    });
  }

  const updatedData = { name, email, grade };

  Student.update(id, updatedData, (err, result) => {
    if (err) {
      console.error("❌ Error updating student:", err);
      return res.status(500).json({ success: false, message: "Failed to update student" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, message: "Student updated successfully" });
  });
};

// ========================================
// Delete Student by ID
// ========================================
exports.delete = (req, res) => {
  const id = req.params.id;

  Student.delete(id, (err, result) => {
    if (err) {
      console.error("❌ Error deleting student:", err);
      return res.status(500).json({ success: false, message: "Failed to delete student" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, message: "Student deleted successfully" });
  });
};
