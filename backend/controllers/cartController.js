const pool = require("../config/db");
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { project_id, qty } = req.body;

    if (!project_id) {
      return res.status(400).json({ message: "project_id required" });
    }

     const [existing] = await pool.query(
      "SELECT * FROM cart WHERE user_id = ? AND project_id = ?",
      [userId, project_id]
    );

    if (existing.length > 0) {
      await pool.query(
        "UPDATE cart SET qty = qty + 1 WHERE id = ?",
        [existing[0].id]
      );
    } else {
      await pool.query(
        "INSERT INTO cart (user_id, project_id, qty) VALUES (?, ?, ?)",
        [userId, project_id, qty || 1]
      );
    }

    res.json({ message: "Added to cart" });
  } catch (err) {
    console.error("ADD TO CART ERROR:", err);
    res.status(500).json({ message: "Cart add failed" });
  }
};


exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      `SELECT c.id, c.qty, p.title, p.description
       FROM cart c
       JOIN projects p ON p.id = c.project_id
       WHERE c.user_id = ?`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch cart" });
  }
};


exports.removeFromCart = async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM cart WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    res.json({ message: "Removed from cart" });
  } catch (err) {
    res.status(500).json({ message: "Remove failed" });
  }
};
