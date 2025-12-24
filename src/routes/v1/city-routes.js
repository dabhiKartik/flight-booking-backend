const express = require("express");

const { CityController } = require("../../controllers");
const {
  CityMiddlewares,
  AuthRequestMiddlewares,
  ApiRateLimit,
} = require("../../middlewares");

const router = express.Router();

router.post(
  "/",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  CityMiddlewares.validateCreateRequest,
  CityController.createCity
);

router.get("/", CityController.getCities);

router.get("/:id", ApiRateLimit.limiter,   CityController.getCity);

router.patch(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  CityController.updateCity
);

router.delete(
  "/:id",
  AuthRequestMiddlewares.checkAuth,
  AuthRequestMiddlewares.isAdmin,
  CityController.destroyCity
);

module.exports = router;
