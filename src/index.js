const express = require("express");
const { ServerConfig } = require("./config");
const apiRoutes = require("./routes");
const connectDB = require("./config/db");
const CRON = require("./utils/common/cron-jobs");
const app = express();
connectDB();
CRON();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", apiRoutes);

app.listen(ServerConfig.PORT, async () => {
  console.log(`Successfully started the server on PORT : ${ServerConfig.PORT}`);
});
