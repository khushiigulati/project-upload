
const router = require("express").Router();
const { auth } = require("../middleware/auth");
const { isAdmin } = require("../middleware/roles");
const pool = require("../config/db");

router.put("/promote/:id", auth, isAdmin, async (req, res) => {
  await pool.query(
    "UPDATE users SET role='admin' WHERE id=?",
    [req.params.id]
  );

  res.json({ message: "User promoted to admin" });
});

module.exports = router;
