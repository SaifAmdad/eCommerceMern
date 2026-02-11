const express = require("express");
const {
  getUsers,
  getUser,
  deleteUser,
  prossesRegister,
  verifyUser,
  updateUser,
  banUnban,
  updatePassword,
  userProfile,
  resetPassword,
  verifyResetPassword,
} = require("../controllers/userController");
const {
  userRegValidator,
  updatePasswordValidator,
  resetPasswordValidator,
} = require("../validators/auth");
const runValidator = require("../validators");
const { isLogin, isAdmin, islogout } = require("../middlewares/auth");
const { userUpload } = require("../middlewares/uploadFile");
const userRouter = express.Router();

userRouter.get("/users", isLogin, isAdmin, getUsers);
userRouter.post(
  "/user/reg",
  userUpload.single("image"),
  userRegValidator,
  runValidator,
  prossesRegister
);
userRouter.post("/user/verify", verifyUser);
userRouter.get("/user/:id", isLogin, getUser);
userRouter.delete("/user/:id", deleteUser);
userRouter.put(
  "/user/update/:id",
  isLogin,
  userUpload.single("image"),
  updateUser
);
userRouter.put("/user/banunban/:id", isLogin, isAdmin, banUnban);
userRouter.put(
  "/user/updatePassword",
  isLogin,
  updatePasswordValidator,
  runValidator,
  updatePassword
);
userRouter.get("/profile", isLogin, userProfile);
userRouter.post("/user/resetPassword", resetPassword);
userRouter.post(
  "/user/verifyResetPassword",
  // resetPasswordValidator,
  // runValidator,
  verifyResetPassword
);

module.exports = userRouter;
