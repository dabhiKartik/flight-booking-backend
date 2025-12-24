const mongoose = require("mongoose");
const { Enums } = require("../utils/common/");

const { BUSINESS, ECONOMY, PREMIUM_ECONOMY, FIRST_CLASS } = Enums.SEAT_TYPE;

const seatSchema = new mongoose.Schema(
  {
    airplaneId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Airplane",
      required: true,
    },
    row: {
      type: Number,
      required: true,
    },
    col: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: [BUSINESS, ECONOMY, PREMIUM_ECONOMY, FIRST_CLASS],
      default: ECONOMY,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Seat", seatSchema);
