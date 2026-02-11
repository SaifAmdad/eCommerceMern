const errorResponse = (res, { statusCode, message }) => {
  return res.status(statusCode || 505).json({
    success: false,
    message: message || "Internal server error!",
  });
};

const successResponse = (res, { statusCode, message, payload }) => {
  return res.status(statusCode || 200).json({
    success: true,
    message: message || "Successfull!",
    payload: payload || {},
  });
};

module.exports = { errorResponse, successResponse };
