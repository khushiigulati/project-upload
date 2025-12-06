const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  // TODO: check DB for user
  res.json({ message: 'Login API working' });
});

module.exports = router;