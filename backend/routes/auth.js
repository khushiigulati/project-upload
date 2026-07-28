
const router = require("express").Router();
const { register, login, profile } = require("../controllers/authController");
const {
  registerValidator,
  loginValidator,
  validate,
} = require("../utils/validators");
const { auth } = require("../middleware/auth");

router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.get("/profile", auth, profile);

module.exports = router;
