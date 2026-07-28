const pool = require("../config/db");


exports.createUser = async (name, email, password, role) => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
    [name, email, password, role]
  );
  return result.insertId;
};


exports.findUserByEmail = async (email) => {
  const [rows] = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0];
};


exports.findUserById = async (id) => {
  const [rows] = await pool.query(
    "SELECT id, name, email, role FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};
