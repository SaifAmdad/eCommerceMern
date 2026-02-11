const { validationResult } = require("express-validator");
const { errorResponse } = require("../controllers/responseController");
const createHttpError = require("http-errors");

const runValidator = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // return errorResponse(422, errors.array[0])
      console.log(errors.array()[0].msg);
      return errorResponse(res, {
        statusCode: 422,
        message: errors.array()[0].msg,
      });
    }
    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = runValidator;
