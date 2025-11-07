const db = require("../config/db");
const Student = require("../model/Student");
const { validationResult } = require('express-validator');

exports.about = (req, res) => {
  res.render("about", { page: "About" });
};

exports.contact = (req, res) => {
  res.render("contact", { page: "Contact" });
};

// Display all students
exports.list = (req, res) => {
  const search = req.query.search || "";
  const page = parseInt(req.query.page) || 1;
  const limit = 8;                            
  const offset = (page - 1) * limit;

  // Count total students (for pagination)
  Student.count(search, (err, countResult) => {
    if (err) {
      console.error("Error counting students:", err);
      return res.status(500).send("Database error");
    }

    const totalStudents = countResult[0].total;
    const totalPages = Math.ceil(totalStudents / limit);

    // Get paginated students
    Student.getPaginated(search, limit, offset, (err, results) => {
      if (err) {
        console.error("Error fetching students:", err);
        return res.status(500).send("Database error");
      }

      res.render("index", {
        page: "Student List",
        students: results,
        search: search,
        currentPage: page,
        totalPages: totalPages,
        updated: req.query.updated
      });
    });
  });
};

// Show Add Form
exports.showAddForm = (req, res) => {
  const { success, error } = req.query; // read query params
  res.render("add", { page: "Add Student", success, error });
};

// Add new student
exports.add = (req, res) => {
  const { name, email, grade } = req.body;
  const newStudent = { name, email, grade };
  Student.create(newStudent, (err) => {
    if (err) {
      console.error("Error adding student:", err);
      return res.redirect("/students/add?error=1"); // redirect with error
    }
    res.redirect("/?success=1"); // redirect with success
  });
};

exports.show = (req, res) => {
  const studentId = req.params.id;
  
  // Fetch student by ID from model
  Student.getById(studentId, (err, result) => {
    if (err) {
      console.error("Error fetching student details:", err);
      return res.status(500).send("Database error");
    }

    if (result.length === 0) {
      return res.status(404).send("Student not found");
    }

    // Render the show.ejs page with student data
    res.render("show", { page: "Student Details", student: result[0]});
  });
};

// Show Edit Form
exports.showEditForm = (req, res) => {
  const id = req.params.id;
  Student.getById(id, (err, results) => {
    if (err) throw err;
    res.render("edit", { page: "Edit Student", student: results[0] });
  });
};

// Update student
exports.update = (req, res) => {
  const id = req.params.id;
  const { name, email, grade } = req.body;
  const updatedData = { name, email, grade };
  Student.update(id, updatedData, (err) => {
    if (err) throw err;
    res.redirect("/?updated=1");
  });
};

// Delete student
exports.delete = (req, res) => {
  const studentId = req.params.id;
  const sql = "DELETE FROM students WHERE id = ?";

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      console.error("Error deleting student:", err);
      return res.status(500).send("Error deleting student");
    }
    res.redirect("/?deleted=1");
  });
};



