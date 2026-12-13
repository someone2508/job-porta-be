const express = require("express");

const app = express();

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Job portal API is running",
    data: {},
  });
});

module.exports = app;
