const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { ServerConfig } = require("../../config");
const AppError = require("../errors/app-error");
const { StatusCodes } = require("http-status-codes");

async function checkPassword(plainPassword, hashedPassword) {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    throw new AppError(
      "Password verification failed",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

function createToken(payload) {
  try {
    return jwt.sign(payload, ServerConfig.JWT_SECRET, {
      expiresIn: ServerConfig.JWT_EXPIRY,
    });
  } catch (error) {
    throw new AppError(
      "Failed to generate authentication token",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

function verifyToken(token) {
  try {
    return jwt.verify(token, ServerConfig.JWT_SECRET);
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new AppError(
        "Authentication token has expired",
        StatusCodes.UNAUTHORIZED
      );
    }

    if (error.name === "JsonWebTokenError") {
      throw new AppError(
        "Invalid authentication token",
        StatusCodes.UNAUTHORIZED
      );
    }

    throw new AppError(
      "Token verification failed",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = {
  checkPassword,
  createToken,
  verifyToken,
};
