const CrudRepository = require("./crud-repository");
const Flight = require("../models/flight-model");
const { FlightAggregation } = require("../utils/common");

class FlightRepository extends CrudRepository {
  constructor() {
    super(Flight);
  }


  async getAllFlights(filter = {}, sort = {}) {
    const pipeline = FlightAggregation.flightDetailsPipeline({filter, sort});
    const response = await Flight.aggregate(pipeline);
    return response;
  }

  async getFlight(id) {
    const pipeline = FlightAggregation.flightDetailsPipeline({id});
    const result = await Flight.aggregate(pipeline);
    return result;
  }

  async updateRemainingSeats(flightId, seats, dec = true) {
    const update = dec
      ? { $inc: { totalSeats: -seats } }
      : { $inc: { totalSeats: seats } };

    const response = await Flight.findByIdAndUpdate(flightId, update, {
      new: true,
    });

    return response;
  }
}

module.exports = FlightRepository;
