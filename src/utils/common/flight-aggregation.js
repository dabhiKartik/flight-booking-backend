const mongoose = require("mongoose");

function flightDetailsPipeline({id, filter = {}, sort = {}} ) {
  const pipeline = [];

  if (id) {
    pipeline.push({
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    });
  }

  if (Object.keys(filter).length) {
    pipeline.push({ $match: filter });
  }

  if (Object.keys(sort).length) {
    pipeline.push({ $sort: sort });
  }

  pipeline.push(
    {
      $lookup: {
        from: "airplanes",
        localField: "airplaneId",
        foreignField: "_id",
        as: "airplane",
      },
    },
    { $unwind: "$airplane" },

    {
      $lookup: {
        from: "airports",
        localField: "departureAirportId",
        foreignField: "code",
        as: "departureAirport",
      },
    },
    { $unwind: "$departureAirport" },

    {
      $lookup: {
        from: "cities",
        localField: "departureAirport.cityId",
        foreignField: "_id",
        as: "departureCity",
      },
    },
    { $unwind: "$departureCity" },

    {
      $lookup: {
        from: "airports",
        localField: "arrivalAirportId",
        foreignField: "code",
        as: "arrivalAirport",
      },
    },
    { $unwind: "$arrivalAirport" },

    {
      $lookup: {
        from: "cities",
        localField: "arrivalAirport.cityId",
        foreignField: "_id",
        as: "arrivalCity",
      },
    },
    { $unwind: "$arrivalCity" },

    {
      $project: {
        flightNumber: 1,
        price: 1,
        departureTime: 1,
        arrivalTime: 1,
        boardingGate: 1,
        totalSeats: 1,
        createdAt: 1,
        updatedAt: 1,

        airplane: {
          _id: 1,
          modelNumber: 1,
          capacity: 1,
        },

        departureAirport: {
          _id: 1,
          name: 1,
          code: 1,
          address: 1,
        },
        departureCity: {
          _id: 1,
          name: 1,
        },

        arrivalAirport: {
          _id: 1,
          name: 1,
          code: 1,
          address: 1,
        },
        arrivalCity: {
          _id: 1,
          name: 1,
        },
      },
    }
  );

  return pipeline;
}

module.exports = { flightDetailsPipeline };
