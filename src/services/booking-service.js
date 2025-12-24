const mongoose = require("mongoose");
const { StatusCodes } = require("http-status-codes");

const {
  BookingRepository,
  UserRepository,
  FlightRepository,
} = require("../repositories");
const AppError = require("../utils/errors/app-error");
const { Enums } = require("../utils/common");
const { EmailConfig } = require("../config");

const { BOOKED, CANCELLED } = Enums.BOOKING_STATUS;

const flightRepository = new FlightRepository();
const bookingRepository = new BookingRepository();
const userRepository = new UserRepository();

async function createBooking(data) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const flight = await flightRepository.get(data.flightId);

    if (!flight) {
      throw new AppError("Flight not found", StatusCodes.NOT_FOUND);
    }

    if (data.noofSeats > flight.totalSeats) {
      throw new AppError("Not enough seats available", StatusCodes.BAD_REQUEST);
    }

    const totalCost = data.noofSeats * flight.price;
    const booking = await bookingRepository.create(
      { ...data, totalCost },
      session
    );

    await flightRepository.updateRemainingSeats(
      data.flightId,
      data.noofSeats,
      session
    );

    await session.commitTransaction();
    session.endSession();

    return booking;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();

    if (error instanceof AppError) throw error;

    throw new AppError(
      "Unable to create booking",
      StatusCodes.INTERNAL_SERVER_ERROR
    );
  }
}

async function makePayment(data) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const booking = await bookingRepository.get(data.bookingId, session);

    if (!booking) {
      throw new AppError(
        "No Booking found with the given ID",
        StatusCodes.NOT_FOUND
      );
    }
    if (booking.status === CANCELLED) {
      throw new AppError("Booking expired", StatusCodes.BAD_REQUEST);
    }

    if (booking.totalCost !== data.totalCost) {
      throw new AppError("Payment Cost mismatch", StatusCodes.BAD_REQUEST);
    }

    if (String(booking.userId) !== String(data.userId)) {
      throw new AppError("User mismatch", StatusCodes.UNAUTHORIZED);
    }

    const user = await userRepository.get(data.userId);

    if (!user) {
      throw new AppError("User not found", StatusCodes.NOT_FOUND);
    }

    await bookingRepository.update(data.bookingId, { status: BOOKED }, session);

    await EmailConfig.sendEmail({
      to: user.email,
      subject: "Flight booked",
      text: `Booking confirmed: ${data.bookingId}`,
    });

    await session.commitTransaction();
    session.endSession();
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    if (error instanceof AppError) throw error;
    throw new AppError("Payment failed", StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

async function cancelOldBookings() {
  const time = new Date(Date.now() - 5 * 60 * 1000);
  return bookingRepository.cancelOldBookings(time);
}

module.exports = {
  createBooking,
  makePayment,
  cancelOldBookings,
};
