const createError = require("http-errors");
const jwt = require("jsonwebtoken");
const { userModel } = require("../models/userModel");
const { successResponse } = require("./responseController");
const mongoose = require("mongoose");
// const { findItemById, deleteItem } = require("../services/findItems");
const fs = require("fs");
const { createJsonWebToken } = require("../helper/jwt");
const { jwtActivationKey, clientURL, defaultImg } = require("../secret");
const emailWithNodemailer = require("../helper/email");
const deleteImg = require("../helper/deleteImg");
const {
  findUsers,
  findUserById,
  deleteUserById,
  updateUserById,
  updateUserPassword,
  forgetUserPassword,
  verifyForgetUserPassword,
} = require("../services/userServices");
const upload = require("../middlewares/uploadFile");
const path = require("path");
const cloudinary = require("../config/cloudinary");

const getUsers = async (req, res, next) => {
  try {
    const search = req.query.search || "";
    const limit = req.query.limit || 5;
    const page = req.query.page || 1;

    // const searchRegExp = new RegExp(".*" + search + ".*", "i");
    // const filter = {
    //   isAdmin: { $ne: true },
    //   $or: [
    //     { name: { $regex: searchRegExp } },
    //     { email: { $regex: searchRegExp } },
    //     { phone: { $regex: searchRegExp } },
    //   ],
    // };
    // const options = { password: 0, isAdmin: 0, isBanned: 0 };
    // const users = await userModel
    //   .find(filter, options)
    //   .limit(limit)
    //   .skip((page - 1) * limit);

    // const totalUser = await userModel.find(filter).countDocuments();

    // if (!users) {
    //   throw createError(404, "User not found");
    // }

    // ===================

    // res.status(200).send({
    //   message: "User api is returnd",
    //   users,
    //   pagination: {
    //     totalUser,
    //     totalPage: Math.ceil(totalUser / limit),
    //     prePage: page - 1 > 0 ? page - 1 : null,
    //     currentPage: page,
    //     nextPage: page + 1 <= Math.ceil(totalUser / limit) ? page + 1 : null,
    //   },
    // });

    const { users, pagination } = await findUsers(search, limit, page);

    return successResponse(res, {
      statusCode: 200,
      message: "Users were returned successfully!",
      payload: {
        users,
        pagination,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const options = { password: 0, isAdmin: 0 };

    // const user = await findItemById(userModel, id);
    // =====================

    const user = await findUserById(id, options);
    // const options = { password: 0 };

    // const user = await userModel.findById(id, options);
    // if (!user) {
    //   throw createError(404, "User not found");
    // }
    return successResponse(res, {
      statusCode: 200,
      message: "Users were returned!",
      payload: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const options = { password: 0 };

    const { user } = await deleteUserById(id, options);

    // await deleteItem(userModel, id);
    // const user = await findItemById(id, options);

    // if (!user) {
    //   throw createError(404, "User not found");
    // }
    // const userImgPath = user.img;
    // fs.access(userImgPath, (err) => {
    //   if (err) {
    //     console.error("user image desnot exist");
    //   } else {
    //     fs.unlink(userImgPath, (err) => {
    //       if (err) throw err;
    //       console.log("user img was deleted");
    //     });
    //   }
    // });

    // await userModel.findByIdAndDelete({ _id: id, isAdmin: false });

    return successResponse(res, {
      statusCode: 200,
      message: "Users was deleted !",
      payload: { user },
    });
  } catch (error) {
    next(error);
  }
};

const prossesRegister = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    const image = req.file?.path;
    console.log("image : " + image);

    // ==== for memory Storage =============
    // const imgBufferString = image.buffer.toString("base64");

    // if (!image || !image.buffer) {
    //   throw createError(409, "User image is required!.");
    // }

    // ==================================
    // if (!image) {
    //   throw createError(409, "User image is required!.");
    // }

    const existUser = await userModel.exists({ email: email });
    if (existUser) {
      throw createError(409, "User exist with this email.");
    }

    const newUser = {
      name,
      email,
      password,
      phone,
      image: image,
    };
    // if (imgBufferString) {
    //   newUser.image = imgBufferString;
    // }
    const token = createJsonWebToken(
      {
        newUser,

        // name,
        // email,
        // password,
        // phone,
      },

      jwtActivationKey,
      "10m"
    );

    // Prepare Email
    const emailData = {
      email,
      subject: "Account activation mail",
      html: `
      <h2>Hello ${name}</h2>
      <p> Please click here to <a href="${clientURL}/api/user/verify/${token}">Activate you account</a> </p>
      `,
    };

    // Sending mail with nodemailer
    try {
      // await emailWithNodemailer(emailData);
    } catch (emailError) {
      next(createError(500, "Error to send email", emailError));
      return;
    }
    return successResponse(res, {
      statusCode: 200,
      message: "Go to your email !!",
      payload: {
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

const verifyUser = async (req, res, next) => {
  try {
    const token = req.body.token;

    if (!token) {
      throw createError(404, "Verification token not found");
    }

    try {
      const decoded = jwt.verify(token, jwtActivationKey);
      if (!decoded) throw createError(401, "User data not decoded !");

      console.log(decoded);

      const userExists = await userModel.exists({
        email: decoded.newUser.email,
      });
      if (userExists) {
        next(createError(409, "user already exist with this email !"));
        return;
      }

      console.log(decoded.newUser.image);
      const image = decoded.newUser.image;

      if (image) {
        const response = await cloudinary.uploader.upload(image, {
          folder: "eCommerceMern/user",
        });

        console.log("Cloudinary " + response);
        decoded.newUser.image = response.secure_url;
      }

      await userModel.create(decoded.newUser);
      return successResponse(res, {
        statusCode: 201,
        message: "User was verified succesfully !",
        payload: {
          decoded,
        },
      });
    } catch (error) {
      if (error.name == "TokenExpiredError") {
        throw createError(401, "Verification link has been expire!");
      } else if (error.name == "JsonWebTokenError") {
        throw createError(401, "Invalid token");
      } else {
        throw error;
      }
    }
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const id = req.params.id;

    const getInfo = req.body;
    const image = req.file?.path;

    const updatedUser = await updateUserById(id, getInfo, image);

    // const user = await findUserById(userModel, id);
    // console.log(user.image);
    // const updateOptions = {
    //   new: true,
    //   runValidators: true,
    //   context: "query",
    // };

    // // getting info for updating.........
    // const getInfo = req.body;
    // let updates = {};

    // // if (getInfo.name) {
    // //   updates.name = getInfo.name;
    // // }
    // // if (getInfo.password) {
    // //   updates.password = getInfo.password;
    // // }
    // // if (getInfo.email) {
    // //   updates.email = getInfo.email;
    // // }
    // // if (getInfo.phone) {
    // //   updates.phone = getInfo.phone;
    // // }

    // for (let key in getInfo) {
    //   if (["name", "email", "phone", "password"].includes(key)) {
    //     updates[key] = getInfo[key];
    //   } else if (["address"].includes(key)) {
    //     throw new Error("Address cannot be updated!");
    //   }
    // }

    // if (image) {
    //   if (image.size > 1024 * 1024 * 2) {
    //     throw new Error("Image size too big! can be maximum 2 MB");
    //   }
    //   // updates.image = image.buffer.toString("base64"); //for memoryStorage

    //   updates.image = image.path;
    //   user.image !== defaultImg && deleteImg(user.image);
    // }

    // const updateUserInfo = await userModel
    //   .findByIdAndUpdate(id, updates, updateOptions)
    //   .select("-password");
    // if (!updateUserInfo) {
    //   throw new Error("User does not exist with this ID");
    // }

    return successResponse(res, {
      statusCode: 200,
      message: "Users was updated !",
      payload: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

const banUnban = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await findUserById(id);
    console.log(user.isBanned);
    const updateOptions = {
      new: true,
      runValidators: true,
      context: "query",
    };

    // getting info for updating.........
    const action = req.body.action;
    let updates = {};
    let message;

    if (action == "ban") {
      updates = { isBanned: true };
      message = "user was banned successfully!";
    } else if (action == "unban") {
      updates = { isBanned: false };
      message = "user was unbanned successfully!";
    } else {
      throw new Error("Undifined action!");
    }

    const updateUserInfo = await userModel
      .findByIdAndUpdate(id, updates, updateOptions)
      .select("-password");
    if (!updateUserInfo) {
      throw new Error("User does not exist with this ID");
    }
    return successResponse(res, {
      statusCode: 200,
      message,
      payload: updateUserInfo,
    });
  } catch (error) {
    next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const token = await req.cookies.accessToken;
    const id = jwt.decode(token).user._id;
    console.log(id);
    const { oldPassword, newPassword } = req.body;

    const updatedUser = await updateUserPassword(id, oldPassword, newPassword);

    // const updatedUser = await userModel
    //   .findByIdAndUpdate(id, updates, updateOptions)
    //   .select("-password");
    // if (!updateUser) {
    //   throw new Error("User does not exist with this ID");
    // }
    return successResponse(res, {
      statusCode: 200,
      message: "Password updated successfully!",
      payload: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

const userProfile = async (req, res, next) => {
  try {
    const token = await req.cookies.accessToken;
    if (!token) {
      throw new Error("Accesss token not found. Please Login first");
    }
    const email = jwt.decode(token).user.email;
    console.log(email);
    const myProfile = await userModel
      .findOne({ email: email })
      .select("-password -isBanned");
    return successResponse(res, {
      statusCode: 200,
      message: "Profile is retured successfully!",
      payload: myProfile,
    });
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      throw new Error("Email is required!");
    }

    const token = await forgetUserPassword(email, res);
    // success responce ......
    return successResponse(res, {
      statusCode: 200,
      message: "Go to your email !!",
      payload: {
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

const verifyResetPassword = async (req, res, next) => {
  try {
    const { token, newPassword, confirmPassword } = req.body;

    // const token = req.body.token;

    // if (!token) {
    //   throw createError(404, "Verification token not found");
    // }

    // try {
    //   const decoded = jwt.verify(token, jwtActivationKey);
    //   if (!decoded) throw createError(401, "User data not decoded !");

    //   console.log(decoded);

    //   const userExists = await userModel.exists({
    //     email: decoded.newUser.email,
    //   });
    //   if (userExists) {
    //     next(createError(409, "user already exist with this email !"));
    //     return;
    //   }

    //   await userModel.create(decoded.newUser);
    //   return successResponse(res, {
    //     statusCode: 201,
    //     message: "User was verified succesfully !",
    //     payload: {
    //       decoded,
    //     },
    //   });
    // } catch (error) {
    //   if (error.name == "TokenExpiredError") {
    //     throw createError(401, "Verification link has been expire!");
    //   } else if (error.name == "JsonWebTokenError") {
    //     throw createError(401, "Invalid token");
    //   } else {
    //     throw error;
    //   }
    // }

    const { updatedPassword } = await verifyForgetUserPassword(
      token,
      newPassword,
      confirmPassword
    );

    return successResponse(res, {
      statusCode: 201,
      message: "Password reset succesfully !",
      payload: {
        updatedPassword,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};
