const data = require("../data");
const { productModel } = require("../models/productModel");
const { userModel } = require("../models/userModel");

const seedUser = async (req, res, next) => {
  try {
    // deleting all existing data
    await userModel.deleteMany({});

    // inserting users
    const user = await userModel.insertMany(data.user);

    // successfull respons
    return res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};
const seedUsers = async (req, res, next) => {
  try {
    await userModel.deleteMany({});
    const users = await userModel.insertMany(data.users);
    return res.status(201).json(users);
  } catch (error) {
    next(error);
  }
};

const seedProduct = async (req, res, next) => {
  try {
    // deleting all existing data
    await productModel.deleteMany({});

    // inserting users
    const user = await productModel.insertMany(data.product);

    // successfull respons
    return res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};
module.exports = { seedUser, seedUsers, seedProduct };
