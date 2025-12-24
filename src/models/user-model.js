const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const { ServerConfig } = require("../config");
const { Enums } = require("../utils/common");
const { ADMIN, FLIGHT_COMPANY, CUSTOMER } = Enums.USER_ROLES_ENUMS;


const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,

      validate: {
        validator: validator.isEmail,
        message: "Please enter a valid email",
      },
    },

    password: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 16,
    },
    role: {
      type: String,
      enum: [ADMIN, FLIGHT_COMPANY, CUSTOMER],
      required: true,
      default: CUSTOMER,
    },
  },
  {
    timestamps: true,
  }
);


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(
    this.password,
    Number(ServerConfig.SALT_ROUNDS)
  );
});

module.exports = mongoose.model("User", userSchema);
