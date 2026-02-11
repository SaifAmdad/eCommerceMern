const { body } = require("express-validator");

// reistration validation
const userRegValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required!")
    .isLength({ min: 3, max: 32 })
    .withMessage("Name should be between 3 to 32 char"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required!")
    .isEmail()
    .withMessage("Enter a valid email"),

  body("phone").trim().notEmpty().withMessage("Phone number is required!"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required!")
    .isLength({ min: 4 })
    .withMessage("Password should be minimum 4"),
  // .isStrongPassword()
  // .withMessage("Choose a strong password"),

  // body("image").optional().isString(),
  // body("image")
  //   .custom((value, { req }) => {
  //     if (!req.file || !req.file.buffer) {
  //       throw new Error("user img is required");
  //     }
  //     return true;
  //   })
  //   .withMessage("user img is required"),
];
// sign in validaton
const userLoginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required!")
    .isEmail()
    .withMessage("Enter a valid email"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required!")
    .isLength({ min: 4 })
    .withMessage("Password should be minimum 4"),
  // .isStrongPassword()
  // .withMessage("Choose a strong password"),
];
//  update password validation
const updatePasswordValidator = [
  body("oldPassword")
    .trim()
    .notEmpty()
    .withMessage("Old password is required!"),

  body("newPassword")
    .trim()
    .notEmpty()
    .withMessage("new password is required!"),

  body("confirmPassword")
    .trim()
    .notEmpty()
    .withMessage("Input confirm password")
    .custom((v, { req }) => {
      if (v !== req.body.newPassword) {
        throw new Error("New password and Confirm password are not matched!");
      }
      return true;
    }),
];

// Reset password validation
const resetPasswordValidator = [
  body("newPassword")
    .trim()
    .notEmpty()
    .withMessage("new password is required!"),

  body("confirmPassword")
    .trim()
    .notEmpty()
    .withMessage("Input confirm password")
    .custom((v, { req }) => {
      if (v !== req.body.newPassword) {
        throw new Error("New password and Confirm password are not matched!");
      }
      return true;
    }),
];

module.exports = {
  userRegValidator,
  userLoginValidator,
  updatePasswordValidator,
  resetPasswordValidator,
};
