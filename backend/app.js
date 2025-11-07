// =======================================
// app.js — Node.js + Express API Server
// =======================================

const express = require("express");
const path = require("path");
const cors = require("cors");

// Initialize express
const app = express();

// Middleware
app.use(cors()); // ✅ Allow Vue frontend to access backend
app.use(express.json()); // ✅ Parse JSON data from requests
app.use(express.urlencoded({ extended: true })); // ✅ Handle form data

// Set EJS as the template engine (optional)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "view"));

// ===============================
// Routes
// ===============================

// Web routes (optional if you use EJS views)
const webRoutes = require("./routes/web");
app.use("/", webRoutes);

// API routes
const apiRoutes = require("./routes/api");
app.use("/api", apiRoutes);

// ===============================
// Server Start
// ===============================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Connect PORT : within connect port too, we can create 2 step 
// step 1: use not .env 

// ** use usually:
// const port = 2000
// app.listen(port, ()=>{
//     console.log(`Server Running at Port this: ${port}`);
// });

// ** use nodemon 
// const port = process.env.port || 2000
// app.listen(port, ()=>{
//     console.log(`${port}`);
// });


