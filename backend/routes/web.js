const express = require("express");
const router = express.Router();

// Import controller
const StudentController = require("../controller/StudentController");

// ===============================
// Static Pages (optional)
// ===============================
// If you have pages like Home, About, Contact, define them here
router.get("/about", StudentController.about);
router.get("/contact", StudentController.contact);

// ===============================
// Student CRUD Routes
// ===============================

// Display all students
router.get("/", StudentController.list);

// Show form to add a new student
router.get("/students/add", StudentController.showAddForm);

// Add a new student
router.post("/students/add", StudentController.add);

// Show form to edit a student
router.get("/students/edit/:id", StudentController.showEditForm);

// Update student
router.post("/students/edit/:id", StudentController.update);

// Show View 
router.get("/students/show/:id", StudentController.show);

// Delete
router.post("/students/delete/:id", StudentController.delete);

module.exports = router;
