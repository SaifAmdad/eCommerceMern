const express = require("express");
const {
  seedUser,
  seedUsers,
  seedProduct,
} = require("../controllers/seedController");
const { isAdmin } = require("../middlewares/auth");
const seedRouter = express.Router();

seedRouter.get("/user", seedUser);
seedRouter.get("/users", seedUsers);
seedRouter.get("/product", seedProduct);

module.exports = seedRouter;
