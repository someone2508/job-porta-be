require("dotenv").config({ quiet: true });

const app = require("./app");
const { testDatabaseConnection } = require("./config/database");
const { connectRedis } = require("./config/redis");
const logger = require("./utils/logger");

const PORT = Number(process.env.PORT) || 4000;

const { isProduction } = require("../src/config/appConfig");

async function startSever() {
  // process env secret imp

  // database connection
  try {
    await testDatabaseConnection();
    logger.info("[MYSQL] connected successfully!");
  } catch (error) {
    logger.error("[MYSQL] connection failed: ", error.message || error.code);
    process.exit(1);
  }
  // redis connection
  if (isProduction) connectRedis();

  app.listen(PORT, () => {
    logger.info(
      `Server running on https://localhost:${PORT} and ENV ${process.env.NODE_ENV}`
    );
  });
}

startSever();
