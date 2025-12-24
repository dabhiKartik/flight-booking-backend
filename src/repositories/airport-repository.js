const CrudRepository = require("./crud-repository");
const Airport = require("../models/airport-model");

class AirportRepository extends CrudRepository {
  constructor() {
    super(Airport);
  }
}

module.exports = AirportRepository;
