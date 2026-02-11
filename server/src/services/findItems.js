const createError = require("http-errors");
const { userModel } = require("../models/userModel");
const mongoose = require("mongoose");
const { error } = require("console");
const deleteImg = require("../helper/deleteImg");
const fs = require("fs").promises;

const findItemById = async (Model, id) => {
  try {
    const options = { password: 0 };
    const user = await Model.findById(id, options);

    if (!user) {
      throw createError(404, "User not found by this id!");
    }
    return user;
  } catch (error) {
    if (error instanceof mongoose.Error) {
      throw createError(404, "invalid id");
    }
    throw error;
  }
};

const deleteItem = async (Model, id) => {
  try {
    const options = { password: 0 };
    const user = await Model.findById(id, options);

    if (!user) {
      throw createError(404, "User not found");
    } else if (!user.image) {
      throw new Error("User image not found");
    }
    const userImgPath = user.image;

    // fs.access(userImgPath)
    //   .then(() => fs.unlink(userImgPath))
    //   .then(() => console.log("User image was deleted!"))
    //   .catch((error) => console.log("error"));

    await deleteImg(userImgPath);

    /*
    fs.access(userImgPath, (err) => {
      if (err) {
        console.error("user image desnot exist");
      } else {
        fs.unlink(userImgPath, (err) => {
          if (err) throw err;
          console.log("user img was deleted");
        });
      }
    });

    */

    await Model.findByIdAndDelete({ _id: id, isAdmin: false });
  } catch (error) {
    if (error instanceof mongoose.Error) {
      throw createError(404, "invalid id");
    }
    throw error;
  }
};
module.exports = { findItemById, deleteItem };
