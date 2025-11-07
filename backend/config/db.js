const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

// Create connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.getConnection((err, conn) => {
  if (err) {
    console.error("❌ Database Connection Failed:", err);
  } else {
    console.log("✅ Database Connected Successfully!");
    conn.release();
  }
});

module.exports = db;
