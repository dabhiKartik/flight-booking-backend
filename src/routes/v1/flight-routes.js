const express = require("express");

const { FlightController } = require("../../controllers");
const {
  FlightMiddlewares,
  AuthRequestMiddlewares,
} = require("../../middlewares");
const router = express.Router();

router.post(
  "/",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  FlightMiddlewares.validateCreateRequest,
  FlightController.createFlight
);

router.get("/", FlightController.getAllFlights);

router.get("/:id", FlightController.getFlight);

router.patch(
  "/:id/seats",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  FlightMiddlewares.validateUpdateSeatsRequest,
  FlightController.updateSeats
);

module.exports = router;
