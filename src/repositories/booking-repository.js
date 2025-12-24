const CrudRepository = require("./crud-repository");
const Booking = require("../models/booking-model");
const { Enums } = require("../utils/common");

const { CANCELLED, BOOKED } = Enums.BOOKING_STATUS;

class BookingRepository extends CrudRepository {
  constructor() {
    super(Booking);
  }

  async cancelOldBookings(timestamp) {
    return Booking.updateMany(
      { createdAt: { $lt: timestamp }, status: { $nin: [BOOKED, CANCELLED] } },
      { status: CANCELLED }
    );
  }
}

module.exports = BookingRepository;
