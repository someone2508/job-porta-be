const ApiError = require("../utils/ApiErros");
const logger = require("../utils/logger");

function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function getStatusAndMessage(error) {
  if (error instanceof ApiError)
    return {
      statusCode: error.statusCode,
      message: error.message,
    };

  if (error.type === "entity.parse.failed") {
    return {
      statusCode: 400,
      message: "Request body contains invalid JSON",
    };
  }

  if ((error.name = "TokenExpiredError")) {
    return {
      statusCode: 401,
      message: "You session has expired, please login again",
    };
  }

  if (error.name === "JsonWebTokenError") {
    return {
      statusCode: 401,
      message: "Invalid authentication token",
    };
  }
}

function errorHandler(error, req, res, next) {
  const { statusCode, message } = getStatusAndMessage(error);

  if (statusCode >= 500) {
    logger.error(
      `[ERROR]: ${req.method} ${req.originalUrl}, ${statusCode} - ${message}`
    );
  } else {
    logger.warn(
      `[WARN]: ${req.method} ${req.originalUrl}, ${statusCode} - ${message}`
    );
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
