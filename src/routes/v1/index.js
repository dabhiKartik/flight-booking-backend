/** @format */

const express = require("express");
const router = express.Router();
const { InfoController } = require("../../controllers");

const airplaneRoutes = require("./airplane-routes");
const cityRoutes = require("./city-routes");
const airportRoutes = require("./airport-routes");
const flightRoutes = require("./flight-routes");
const userRouter = require("./user-route");
const bookingRouter = require("./booking-routes");
const { checkAuth,isAdmin } = require("../../middlewares/user-middlewares");

router.use("/airplanes", airplaneRoutes);
router.use("/cities", cityRoutes);
router.use("/airports", airportRoutes);
router.use("/flights", flightRoutes);
router.use("/user", userRouter);
router.get("/info", checkAuth,isAdmin, InfoController.info);
router.use("/bookings", bookingRouter);

module.exports = router;
