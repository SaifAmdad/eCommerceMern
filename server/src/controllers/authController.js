const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { userModel } = require("../models/userModel");
const { successResponse } = require("./responseController");
const { jwtAccessKey, jwtRefreshKey } = require("../secret");
const { createJsonWebToken } = require("../helper/jwt");
const { decode } = require("jsonwebtoken");

const loginHeldeller = async (req, res, next) => {
  try {
    // email, password req.body

    const { email, password } = req.body;
    // exist user with email

    const user = await userModel.findOne({ email });
    if (!user) {
      throw new Error("User does not exist with this email, Please register");
    }
    // compare password
    const matchPassword = await bcryptjs.compare(password, user.password);
    if (!matchPassword) {
      throw new Error("Email or Password does not match. try again later");
    }
    // isBanned
    if (user.isBanned) {
      throw new Error("You are banned. Please contact to authority");
    }

    // access token for login cookie

    const accessToken = await createJsonWebToken(
      {
        user,
      },

      jwtAccessKey,
      "15m"
    );

    await res.cookie("accessToken", accessToken, {
      maxAge: 15 * 60 * 1000,
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    //  refresh token genarate

    const refreshToken = await createJsonWebToken(
      {
        user,
      },

      jwtRefreshKey,
      "10d"
    );

    await res.cookie("refreshToken", refreshToken, {
      maxAge: 10 * 24 * 60 * 60 * 1000, // valid for 10 days
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    console.log(decode(accessToken));
    const userReturn = await userModel.findOne({ email }).select("-password");
    // success responce ==========
    return successResponse(res, {
      statusCode: 200,
      message: "Loged in successfully!",
      payload: { userReturn },
    });
  } catch (error) {
    next(error);
  }
};

const logoutHandeller = async (req, res, next) => {
  try {
    await res.clearCookie("accessToken");
    await res.clearCookie("refreshToken");

    // success responce ==========
    return successResponse(res, {
      statusCode: 200,
      message: "Loged out successfully!",
    });
  } catch (error) {
    next(error);
  }
};

const refreshTokenHandeller = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    const decoded = await jwt.verify(refreshToken, jwtRefreshKey);

    if (!decoded) {
      throw new Error("Refresh token not valid");
    }
    console.log(decoded.user);
    const accessToken = await createJsonWebToken(
      decoded.user,
      jwtAccessKey,
      "15m"
    );

    await res.cookie("accessToken", accessToken, {
      maxAge: 15 * 60 * 1000,
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });
    return successResponse(res, {
      statusCode: 200,
      message: "Refresh token is working fine",
    });
  } catch (error) {
    next(error);
  }
};

const protectHandeller = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;
    if (!accessToken) {
      throw new Error("Access token not found");
    }
    const decoded = await jwt.verify(accessToken, jwtAccessKey);

    if (!decoded) {
      throw new Error("Access token is not valid");
    }
    console.log(decoded.user);

    return successResponse(res, {
      statusCode: 200,
      message: "Protected access successfully!",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginHeldeller,
  logoutHandeller,
  refreshTokenHandeller,
  protectHandeller,
};
