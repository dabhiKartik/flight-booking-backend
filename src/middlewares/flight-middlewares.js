const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app-error');

function validateCreateRequest(req, res, next) {
  const requiredFields = [
    'flightNumber',
    'airplaneId',
    'departureAirportId',
    'arrivalAirportId',
    'arrivalTime',
    'departureTime',
    'price',
    'totalSeats',
  ];

  for (const field of requiredFields) {
    if (!req.body[field]) {
      ErrorResponse.message = 'Something went wrong while creating flight';
      ErrorResponse.error = new AppError(
        [`${field} not found in the incoming request in the correct form`],
        StatusCodes.BAD_REQUEST
      );
      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }
  }
  next();
}

function validateUpdateSeatsRequest(req, res, next) {
  if (!req.body.seats) {
    ErrorResponse.message = 'Something went wrong while updating seats';
    ErrorResponse.error = new AppError(
      ['Seats not found in the incoming request in the correct form'],
      StatusCodes.BAD_REQUEST
    );
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
  next();
}

module.exports = {
  validateCreateRequest,
  validateUpdateSeatsRequest,
};