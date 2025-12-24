const { StatusCodes } = require("http-status-codes");
const { CityRepository } = require("../repositories");
const AppError = require("../utils/errors/app-error");
const { ErrorResponse } = require("../utils/common");

const cityRepository = new CityRepository();

async function createCity(data) {
  try {
    const city = await cityRepository.create(data);
    return city;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("City already exists", StatusCodes.BAD_REQUEST);
    }

    if (error.name === "ValidationError" && error.errors) {
      const explanation = Object.values(error.errors).map((err) => err.message);

      throw new AppError(
        "Validation failed",
        StatusCodes.BAD_REQUEST,
        explanation
      );
    }

    throw new AppError(
      "Cannot create a new city",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getCities() {
  try {
    const cities = await cityRepository.getAll();

    return cities;
  } catch (error) {
    throw new AppError(
      "Cannot fetch data of all the airplanes",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getCity(id) {
  try {
    const city = await cityRepository.get(id);

    return city;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The city  you requested is not present",
        error.statusCode
      );
    }
    throw new AppError("Cannot fetch data of city");
  }
}

async function updateCity(id, data) {
  try {
    const city = await cityRepository.update(id, data);
    if (!city) {
      throw new AppError(
        "The city you want to update is not present",
        StatusCodes.NOT_FOUND
      );
    }
    return city;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("City already exists", StatusCodes.BAD_REQUEST);
    }

    if (error.name === "ValidationError" && error.errors) {
      const explanation = Object.values(error.errors).map((err) => err.message);

      throw new AppError(
        "Validation failed",
        StatusCodes.BAD_REQUEST,
        explanation
      );
    }
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError(
      "Cannot update a city",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function destroyCity(id) {
  try {
    const city = await cityRepository.destroy(id);

    return city;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The city  you want to delete is not present",
        error.statusCode
      );
    }
    throw new AppError("cannot delete city");
  }
}

module.exports = {
  createCity,
  getCities,
  getCity,
  updateCity,
  destroyCity,
};
