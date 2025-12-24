const { StatusCodes } = require("http-status-codes");
const { AirportRepository } = require("../repositories");
const AppError = require("../utils/errors/app-error");

const airportRepository = new AirportRepository();

async function createAirport(data) {
  try {
    return await airportRepository.create(data);
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      const value = error.keyValue[field];

      throw new AppError(
        `${field} '${value}' already exists`,
        StatusCodes.BAD_REQUEST
      );
    }

    if (error.name === "ValidationError") {
      const explanation = Object.values(error.errors).map((err) => err.message);

      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }

    if (error.name === "CastError") {
      throw new AppError(`Invalid ${error.path}`, StatusCodes.BAD_REQUEST);
    }

    throw new AppError(
      "Cannot create a new Airport object",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getAirports() {
  try {
    return await airportRepository.getAll();
  } catch (error) {
    throw new AppError(
      "Cannot fetch data of all the airports",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getAirport(id) {
  try {
    return await airportRepository.get(id);
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The airport you requested is not present",
        error.statusCode
      );
    }
    throw new AppError(
      "Cannot fetch data of the airport",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function updateAirport(id, data) {
  try {
    const airport = await airportRepository.update(id, data);
    if (!airport) {
      throw new AppError("The requested airport does not exist");
    }

    return airport;
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      const value = error.keyValue[field];

      throw new AppError(
        `${field} '${value}' already exists`,
        StatusCodes.BAD_REQUEST
      );
    }

    if (error.name === "ValidationError") {
      const explanation = Object.values(error.errors).map((err) => err.message);

      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }

    if (error.name === "CastError") {
      throw new AppError(`Invalid ${error.path}`, StatusCodes.BAD_REQUEST);
    }
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError(
      "Cannot update Airport object",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function destroyAirport(id) {
  try {
    const airport = await airportRepository.destroy(id);
    return airport;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The airport you requested to delete is not present",
        error.statusCode
      );
    }
    throw new AppError(
      "Cannot destroy the airport",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = {
  createAirport,
  getAirports,
  getAirport,
  destroyAirport,
  updateAirport,
};
