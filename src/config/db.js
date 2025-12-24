const mongoose = require("mongoose");
const { MONGO_URI } = require("./server-config");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error(`Error connecting to the database: ${error}`);
    process.exit(1);
  }
};

module.exports = connectDB;
