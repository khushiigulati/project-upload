
const pool = require("../config/db");

async function getCartItems(userId) {
  const [rows] = await pool.query(
    "SELECT * FROM CartItems WHERE userId = ?",
    [userId]
  );
  return rows;
}

module.exports = { getCartItems };
