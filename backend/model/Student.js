const db = require("../config/db");

const Student = {
  getAll: (callback) => {
    db.query("SELECT * FROM students", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM students WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO students (name, email, grade) VALUES (?, ?, ?)",
      [data.name, data.email, data.grade],
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      "UPDATE students SET name = ?, email = ?, grade = ? WHERE id = ?",
      [data.name, data.email, data.grade, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM students WHERE id = ?", [id], callback);
  },

  // Search students by name
  searchByName: (name, callback) => {
    const sql = "SELECT * FROM students WHERE name LIKE ?";
    const params = [`%${name}%`]; // Partial match
    db.query(sql, params, callback);
  },

  // ✅ Get paginated students with optional search
  getPaginated: (search, limit, offset, callback) => {
    let sql = "SELECT * FROM students";
    const params = [];

    if (search) {
      sql += " WHERE name LIKE ?";
      params.push(`%${search}%`);
    }

    sql += " ORDER BY id DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    db.query(sql, params, callback);
  },

  // ✅ Count total students (needed for pagination)
  count: (search, callback) => {
    let sql = "SELECT COUNT(*) AS total FROM students";
    const params = [];

    if (search) {
      sql += " WHERE name LIKE ?";
      params.push(`%${search}%`);
    }

    db.query(sql, params, callback);
  },
};

module.exports = Student;
