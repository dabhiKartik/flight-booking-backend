const express = require("express");

const { BookingController } = require("../../controllers");
const { AuthRequestMiddlewares, ApiRateLimit } = require("../../middlewares");
const router = express.Router();

router.post(
  "/",
  ApiRateLimit.limiter,
  AuthRequestMiddlewares.checkAuth,
  BookingController.createBooking
);

router.post(
  "/payments",
  AuthRequestMiddlewares.checkAuth,
  BookingController.makePayment
);

module.exports = router;
