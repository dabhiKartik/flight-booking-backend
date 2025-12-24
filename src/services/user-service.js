const { StatusCodes } = require("http-status-codes");
const { UserRepository } = require("../repositories");
const AppError = require("../utils/errors/app-error");
const { Auth, Enums } = require("../utils/common");

const userRepository = new UserRepository();

async function create(data) {
  try {
    const user = await userRepository.create(data);
    return user;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Email already exists", StatusCodes.BAD_REQUEST);
    }
    if (error.name === "ValidationError") {
      const explanation = Object.values(error.errors).map((e) => e.message);
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }

    throw new AppError(
      "Cannot create a new user object",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function signin(data) {
  try {
    const user = await userRepository.getUserByEmail(data.email);
    if (!user) {
      throw new AppError(
        "No user found for the given email",
        StatusCodes.NOT_FOUND
      );
    }
    const passwordMatch = Auth.checkPassword(data.password, user.password);
    if (!passwordMatch) {
      throw new AppError("Invalid password", StatusCodes.BAD_REQUEST);
    }
    const jwt = Auth.createToken({ id: user.id, email: user.email });
    return jwt;
  } catch (error) {
    if (error instanceof AppError) throw error;

    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function isAuthenticated(token) {
  try {
    if (!token) {
      throw new AppError("Missing JWT token", StatusCodes.BAD_REQUEST);
    }

    const decoded = Auth.verifyToken(token);
    const user = await userRepository.get(decoded.id);

    if (!user) {
      throw new AppError("No user found", StatusCodes.NOT_FOUND);
    }

    return user._id;
  } catch (error) {
    if (error instanceof AppError) throw error;

    if (error.name === "JsonWebTokenError") {
      throw new AppError("Invalid JWT token", StatusCodes.BAD_REQUEST);
    }

    if (error.name === "TokenExpiredError") {
      throw new AppError("JWT token expired", StatusCodes.BAD_REQUEST);
    }

    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function isAdmin(userId) {
  try {
    const user = await userRepository.get(userId);

    if (!user) {
      throw new AppError("No user found", StatusCodes.NOT_FOUND);
    }
    return user.role === Enums.USER_ROLES_ENUMS.ADMIN;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(
      "Something went wrong",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = {
  create,
  signin,
  isAuthenticated,
  isAdmin,
};
