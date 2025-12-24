const { StatusCodes } = require("http-status-codes");
const { FlightRepository } = require("../repositories");
const AppError = require("../utils/errors/app-error");

const flightRepository = new FlightRepository();

async function createFlight(data) {
  try {
    const flight = await flightRepository.create(data);
    return flight;
  } catch (error) {

    if (error.name === "ValidationError") {
      const explanation = Object.values(error.errors).map((e) => e.message);
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError(
      "Cannot create a new Flight object",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getAllFlights(query) {
  try {
    const customFilter = {};
    let sortFilter = {};
    const endingTripTime = " 23:59:00";

    if (query.trips) {
      const [departureAirportId, arrivalAirportId] = query.trips.split("-");

      customFilter.departureAirportId = departureAirportId;
      customFilter.arrivalAirportId = arrivalAirportId;
    }

    if (query.prices) {
      const [minPrice, maxPrice] = query.prices.split("-");
      customFilter.price = {
        $gte: minPrice == undefined ? 0 : Number(minPrice),
        $lte: maxPrice == undefined ? 20000 : Number(maxPrice),
      };
    }

    if (query.Travelers) {
      customFilter.totalSeats = {
        $gte: Number(query.Travelers),
      };
    }

    if (query.tripDate) {
      customFilter.departureTime = {
        $gte: new Date(query.tripDate),
        $lte: new Date(query.tripDate + endingTripTime),
      };
    }

    if (query.sort) {
      const params = query.sort.split(",");
      params.forEach((param) => {
        const [field, order] = param.split("_");
        // Convert 'ASC'/'DESC' to 1/-1, or default uppercase to 1/-1
        sortFilter[field] = order.toUpperCase() === "DESC" ? -1 : 1;
      });
    }

    const flights = await flightRepository.getAllFlights(
      customFilter,
      sortFilter
    );
    return flights;
  } catch (error) {
    throw new AppError(
      "Cannot fetch data of all the flights",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function getFlight(id) {
  try {
    const flight = await flightRepository.getFlight(id);
    return flight;
  } catch (error) {
    if (error.statusCode === StatusCodes.NOT_FOUND) {
      throw new AppError(
        "The flight you requested is not present",
        error.statusCode
      );
    }
    throw new AppError(
      "Cannot fetch data of the flight",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function updateSeats(data) {
  try {
    const flight = await flightRepository.updateRemainingSeats(
      data.flightId,
      data.seats,
      data.dec
    );

    return flight;
  } catch (error) {
    throw new AppError(
      "Cannot update data of the flight",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

module.exports = {
  createFlight,
  getAllFlights,
  getFlight,
  updateSeats,
};
