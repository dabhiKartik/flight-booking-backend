const mongoose = require("mongoose");
const validator = require("validator");


const airplaneSchema = new mongoose.Schema(
  {
    modelNumber: {
      type: String,
      required: true,
      validate: {
        validator: validator.isAlphanumeric,
        message: "modelNumber must contain only letters and numbers",
      },
    },
    capacity: {
      type: Number,
      required: true,
      max: 1000,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Airplane", airplaneSchema);
