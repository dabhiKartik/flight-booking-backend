const express = require("express");

const { AirplaneController } = require("../../controllers");
const {
  AirplaneMiddlewares,
  AuthRequestMiddlewares,
} = require("../../middlewares");

const router = express.Router();

router.post(
  "/",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirplaneMiddlewares.validateCreateRequest,
  AirplaneController.createAirplane
);

router.get("/", AirplaneController.getAirplanes);

router.get("/:id", AirplaneController.getAirplane);

router.delete(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirplaneController.destroyAirplane
);

router.patch(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  AirplaneController.updateAirplane
);

module.exports = router;
