const express = require("express");
const cors = require("cors");

require("./db/database");

const app = express();

app.use(cors());
app.use(express.json());

const jobRoutes = require("./routes/jobRoutes");
app.use("/api", jobRoutes);

app.get("/", (req, res) => {
  res.send("Job Scheduler Backend Running");
});

module.exports = app;