const CrudRepository = require("./crud-repository");
const Airplane = require("../models/airplane-model");

class AirplaneRepository extends CrudRepository {
  constructor() {
    super(Airplane);
  }
}

module.exports = AirplaneRepository;
