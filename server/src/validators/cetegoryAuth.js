const { body } = require("express-validator");

// Reset password validation
const cetegoryValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Cetegory name is required!")
    .isLength({ min: 3 })
    .withMessage("Cetegory name should be minumum 3 charachter"),
];

module.exports = {
  cetegoryValidator,
};
