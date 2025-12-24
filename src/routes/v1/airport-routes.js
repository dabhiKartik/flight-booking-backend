const express = require("express");

const { AirportController } = require("../../controllers");
const {
  AirportMiddlewares,
  AuthRequestMiddlewares,
} = require("../../middlewares");
const router = express.Router();

router.post(
  "/",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirportMiddlewares.validateCreateRequest,
  AirportController.createAirport
);

router.get("/", AirportController.getAirports);

router.get("/:id", AirportController.getAirport);

router.patch(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirportController.updateAirport
);

router.delete(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirportController.destroyAirport
);

module.exports = router;
