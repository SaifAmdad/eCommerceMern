const { Schema, model } = require("mongoose");
const bcrypt = require("bcryptjs");
const { defaultImg } = require("../secret");

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "User name is required!"],
      trim: true,
      maxlength: [35, "Max length is 35"],
      minlength: [5, "Min length is 5"],
    },
    email: {
      type: String,
      required: [true, "User name is required!"],
      trim: true,
      unique: true,
      lowercase: true,
      validate: {
        validator: (v) => {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: "Invalid email address format",
      },
    },
    password: {
      type: String,
      required: [true, "Enter password"],
      minlength: [6, "Minimum 6 ch!"],
      set: (v) => bcrypt.hashSync(v, bcrypt.genSaltSync(10)),
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    image: {
      type: String,
      default: defaultImg,

      // ===== For memoryStorage
      // type: Buffer,
      // contentType: String,
      // required: [true, "Buffer image is required"],
    },
    address: {
      type: String,
      // required: [true, "Address is required"],
      default: "Satkania, Chittagong",
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    // isStudent: {
    //   type: Boolean,
    //   default: false,
    // },
    // isModerator: {
    //   type: Boolean,
    //   default: false,
    // },
    // isTeacher: {
    //   type: Boolean,
    //   default: false,
    // },
    isBanned: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const userModel = model("users", userSchema);

module.exports = { userModel };
