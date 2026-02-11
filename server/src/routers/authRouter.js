const express = require("express");
const runValidator = require("../validators");
const {
  loginHeldeller,
  logoutHandeller,
  refreshTokenHandeller,
  protectHandeller,
} = require("../controllers/authController");
const { islogout, isLogin, isBanned } = require("../middlewares/auth");
const { userLoginValidator } = require("../validators/auth");
const authRouter = express.Router();

authRouter.post(
  "/login",
  userLoginValidator,
  runValidator,
  islogout,
  loginHeldeller
);
authRouter.post("/logout", isLogin, logoutHandeller);
authRouter.get("/refreshToken", refreshTokenHandeller);
authRouter.get("/protect", protectHandeller);

module.exports = authRouter;
