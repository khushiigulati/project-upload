const router = require("express").Router();
const { auth } = require("../middleware/auth");
const cartCtrl = require("../controllers/cartController");

router.post("/add", auth, cartCtrl.addToCart);

module.exports = router;
