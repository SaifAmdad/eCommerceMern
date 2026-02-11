const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { MongooseError } = require("mongoose");
const { userModel } = require("../models/userModel");
const createError = require("http-errors");
const { defaultImg, jwtResetPasswordKey, clientURL } = require("../secret");
const deleteImg = require("../helper/deleteImg");
const { isAdmin } = require("../middlewares/auth");
const { decode } = require("jsonwebtoken");
const { createJsonWebToken } = require("../helper/jwt");
const emailWithNodemailer = require("../helper/email");
const { successResponse } = require("../controllers/responseController");
const { publicIdFromUrl } = require("../helper/cloudinaryImgDelete");
const cloudinary = require("cloudinary");

const findUsers = async (search, limit, page) => {
  try {
    const searchRegExp = new RegExp(".*" + search + ".*", "i");
    const filter = {
      isAdmin: { $ne: true },
      $or: [
        { name: { $regex: searchRegExp } },
        { email: { $regex: searchRegExp } },
        { phone: { $regex: searchRegExp } },
      ],
    };

    const options = { password: 0, isAdmin: 0, isBanned: 0 };
    const users = await userModel
      .find(filter, options)
      .limit(limit)
      .skip((page - 1) * limit);

    const totalUser = await userModel.find(filter).countDocuments();
    console.log(totalUser);
    if (!users) {
      throw new Error("User not found");
    }

    return {
      users,
      pagination: {
        totalUser,
        totalPages: Math.ceil(totalUser / limit),
        prevPage: page - 1 > 0 ? page - 1 : null,
        currentPage: page,
        nextPage: page + 1 <= Math.ceil(totalUser / limit) ? page + 1 : null,
      },
    };
  } catch (error) {
    throw error;
  }
};

const findUserById = async (id, options = {}) => {
  try {
    const user = await userModel.findById(id, options);
    if (!user) {
      throw new Error("user not found with this ID");
    }

    return user;
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

const deleteUserById = async (id, options = {}) => {
  try {
    const user = await userModel.findById(id, (options = {}));
    if (!user) {
      throw new Error("user not found with this ID");
    }
    if (user.isAdmin) {
      throw new Error("Admin cannot be deleted!");
    }
    if (user.image !== defaultImg) {
      // await deleteImg(user.image);
      const publicId = await publicIdFromUrl(user.image);
      const result = await cloudinary.uploader.destroy(
        `eCommerceMern/user/${publicId}`
      );
      console.log("Image deleted successfully!");
    } else if (user.image == defaultImg) {
      console.log("Image is not exist. there is default image only");
    }

    await userModel.findByIdAndDelete({ _id: id, isAdmin: false });
    return user;
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

const updateUserById = async (id, getInfo, image) => {
  try {
    const user = await findUserById(id);
    console.log(user);
    const updateOptions = {
      new: true,
      runValidators: true,
      context: "query",
    };
    let updates = {};
    let count = 1;
    for (let key in getInfo) {
      console.log(key + count++);
      if (["name", "phone", "address"].includes(key)) {
        updates[key] = getInfo[key];
      } else if (key == "email" || key == "password") {
        throw new Error("email and password cannot be update!");
      }
    }

    console.log(getInfo);
    // const image = req.file;
    if (image) {
      if (image > 1024 * 1024 * 2) {
        throw new Error("Image is too large. image can be max 2 MB");
      }
      updates.image = image;
      user.image !== defaultImg && deleteImg(user.image);
    }

    console.log("updates");
    console.log(updates);
    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      updates,
      updateOptions
    );
    // .select("-password");
    if (!updatedUser) {
      throw new Error("User not found with this ID");
    }
    return updatedUser;
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

const updateUserPassword = async (id, oldPassword, newPassword) => {
  try {
    const user = await findUserById(id);
    console.log(user);

    const updateOptions = {
      new: true,
      runValidators: true,
    };

    const matchPassword = await bcryptjs.compare(oldPassword, user.password);
    if (!matchPassword) {
      console.log(matchPassword);
      throw new Error("Password does not match");
    }

    let updates = {};
    updates.password = newPassword;
    const updatedUser = await userModel
      .findByIdAndUpdate(id, updates, updateOptions)
      .select("-password");
    if (!updatedUser) {
      throw new Error("User not found with this ID");
    }
    return updatedUser;
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

const forgetUserPassword = async (email, res) => {
  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      throw new Error("User not registered with this email.");
    }

    // creat json web token
    const token = createJsonWebToken({ email }, jwtResetPasswordKey, "10m");

    // prepare email for sending to user

    const emailData = {
      email,
      subject: "Reset password",
      html: `
      <h2>Hello ${user.name}</h2>
      <p> Please click here to <a href="${clientURL}/api/user/resetPassword/${token}">Reset you password</a> </p>
      `,
    };

    // sending email with nodemailer

    try {
      // await emailWithNodemailer(emailData);
    } catch (emailError) {
      next(new Error("Error to sending email", emailError));
      return;
    }

    return token;
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

const verifyForgetUserPassword = async (
  token,
  newPassword,
  confirmPassword
) => {
  try {
    if (!token) {
      throw new Error("Reset password token not found");
    }

    const updateOptions = {
      new: true,
      runValidators: true,
    };

    let updates = {};
    updates.password = newPassword;
    try {
      const decoded = await jwt.verify(token, jwtResetPasswordKey);
      if (!decoded) {
        throw new Error("User token not decoded");
      }

      const user = await userModel.findOne({ email: decoded.email });

      const updatedPassword = await userModel.findByIdAndUpdate(
        user._id,
        updates,
        updateOptions
      );

      return updatedPassword;
    } catch (error) {
      throw new Error(error);
    }
  } catch (error) {
    if (error instanceof MongooseError) {
      throw createError(500, "invalid id");
    }
    throw error;
  }
};

module.exports = {
  findUsers,
  findUserById,
  deleteUserById,
  updateUserById,
  updateUserPassword,
  forgetUserPassword,
  verifyForgetUserPassword,
};
