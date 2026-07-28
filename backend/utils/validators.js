const { body, validationResult } = require("express-validator");

const registerValidator = [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password min 6 chars"),
];

const loginValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password required"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      error: errors.array().map((e) => e.msg).join(", "),
    });
  }
  next();
};

module.exports = {
  registerValidator,
  loginValidator,
  validate,
};
