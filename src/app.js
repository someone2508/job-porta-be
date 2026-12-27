const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const {
  notFoundHandler,
  errorHandler,
} = require("./middlewares/errror.middleware");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const jobRoutes = require("./routes/job.routes");
const adminRoutes = require("./routes/admin.routes");

const { isDevelopment } = require("./config/appConfig");

const app = express();
app.use(helmet());

// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Job portal API is running",
    data: {},
  });
});

app.get("/api/debug", (req, res) => {
  if (isDevelopment === false)
    return res.status(404).json({
      message: "not found!",
    });

  res.json({
    message: "Debug information",
    nodeVersion: process.version,
    memory: process.memoryUsage(),
    enviornment: process.env.NODE_ENV,
  });
});

app.get("/api/ready", async (req, res) => {
  try {
    const { pool } = require("../src//config/database");

    await pool.query("SELECT 1");

    res.status(200).json({
      status: "ready",
      database: "connected",
    });
  } catch (error) {
    res.status(503).json({
      status: "not_ready",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/job", jobRoutes);
app.use("/api/admin", adminRoutes);

// 404 handler
app.use(notFoundHandler);

// generic global error handler
app.use(errorHandler);

module.exports = app;
