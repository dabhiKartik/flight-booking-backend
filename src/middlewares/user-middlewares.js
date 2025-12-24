const { UserService } = require("../services");
const { ErrorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");
const { StatusCodes } = require("http-status-codes");

function validateAuthRequest(req, res, next) {
  if (!req.body.email) {
    ErrorResponse.message = "Authentication failed";
    ErrorResponse.error = new AppError(
      ["Email is required"],
      StatusCodes.BAD_REQUEST
    );
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  if (!req.body.password) {
    ErrorResponse.message = "Authentication failed";
    ErrorResponse.error = new AppError(
      ["Password is required"],
      StatusCodes.BAD_REQUEST
    );
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
  next();
}

async function checkAuth(req, res, next) {
  try {
    const token = req.header("x-access-token").replace("Bearer ", "");
    const userId = await UserService.isAuthenticated(token);
    req.user = userId;

    next();
  } catch (error) {
    ErrorResponse.message = "Authentication failed";
    ErrorResponse.error = error;

    return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
  }
}

async function isAdmin(req, res, next) {
  try {
    const isAdminUser = await UserService.isAdmin(req.user);

    if (!isAdminUser) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "User not authorized for this action",
      });
    }

    next();
  } catch (error) {
    ErrorResponse.message = "Authentication failed";
    ErrorResponse.error = error;

    return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
  }
}

module.exports = {
  validateAuthRequest,
  checkAuth,
  isAdmin,
};
