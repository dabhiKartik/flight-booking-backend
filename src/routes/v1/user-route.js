const { UserController } = require("../../controllers");
const { AuthRequestMiddlewares, ApiRateLimit } = require("../../middlewares");

const router = require("express").Router();

router.post(
  "/signup",
  ApiRateLimit.limiter,
  AuthRequestMiddlewares.validateAuthRequest,
  UserController.signup
);

router.post(
  "/signin",
  ApiRateLimit.limiter,
  AuthRequestMiddlewares.validateAuthRequest,
  UserController.signin
);

module.exports = router;
