const express = require("express");
const router = express.Router();
const StudentApiController = require("../controller/StudentApiController");

// ===============================
// Student API Routes
// ===============================

// Get all students (with pagination & optional search)
router.get("/students", StudentApiController.getAll);

// Get single student by ID
router.get("/students/:id", StudentApiController.getById);

// Add a new student
router.post("/students", StudentApiController.create);

// Update existing student
router.put("/students/:id", StudentApiController.update);

// Delete a student
router.delete("/students/:id", StudentApiController.delete);

module.exports = router;
