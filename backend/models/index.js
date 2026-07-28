
const pool = require("../config/db");

async function getUserProjects(userId) {
  const [rows] = await pool.query("SELECT * FROM Projects WHERE userId = ?", [userId]);
  return rows;
}

async function getUserCart(userId) {
  const [rows] = await pool.query(
    `SELECT c.id, c.qty, p.title, p.price
     FROM CartItems c
     JOIN Projects p ON c.projectId = p.id
     WHERE c.userId = ?`,
    [userId]
  );
  return rows;
}

module.exports = { getUserProjects, getUserCart };
