const mongoose = require("mongoose");
const { mongoDbUrl } = require("../secret");

const connectDB = async () => {
  try {
    await mongoose.connect(mongoDbUrl);
    console.log("DB connected successfully!");
  } catch (error) {
    console.error("could not connect DB!");
  }
};

module.exports = connectDB;
