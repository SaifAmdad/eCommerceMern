const createError = require("http-errors");
const jwt = require("jsonwebtoken");
const { jwtAccessKey } = require("../secret");
const { userModel } = require("../models/userModel");

const isLogin = async (req, res, next) => {
  try {
    const token = await req.cookies.accessToken;
    if (!token) {
      throw createError(401, "Access token not found");
    }
    const decoded = jwt.verify(token, jwtAccessKey);

    if (!decoded) {
      throw createError(402, "Invalid token");
    }
    // console.log(decoded);
    req.user = decoded.user;
    next();
  } catch (error) {
    next(error);
  }
};

const islogout = async (req, res, next) => {
  try {
    const token = await req.cookies.accessToken;
    if (token) {
      throw createError(401, "User already logged in!");
    }
    next();
  } catch (error) {
    next(error);
  }
};

const isAdmin = async (req, res, next) => {
  try {
    const user = req.user;

    if (!user.isAdmin) {
      throw createError(403, "forbidden. This access is only for  Admin");
    }
    next();
  } catch (error) {
    next(error);
  }
};

const isBanned = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });

    if (user.isBanned) {
      throw createError(403, "You are banned. Please contact to authority!");
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { isLogin, islogout, isAdmin };
