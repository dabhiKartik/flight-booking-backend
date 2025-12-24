const mongoose = require("mongoose");
const { Enums } = require("../utils/common");

const { BOOKED, CANCELLED, INITIATED, PENDING } = Enums.BOOKING_STATUS;

const bookingSchema = new mongoose.Schema(
  {
    flightId: { type: mongoose.Schema.Types.ObjectId, ref: "Flight", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: [BOOKED, CANCELLED, INITIATED, PENDING],
      default: INITIATED,
      required: true,
    },
    noofSeats: { type: Number, default: 1, required: true },
    totalCost: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
