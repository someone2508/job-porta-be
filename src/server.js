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
    logger.error(
      {
        err: {
          message: error.message,
          code: error.code,
          errno: error.errno,
          sqlState: error.sqlState,
          stack: error.stack,
        },
      },
      "[MYSQL] connection failed"
    );
    // process.exit(1);
  }
  // redis connection
  if (isProduction) connectRedis();

  app.listen(PORT, "0.0.0.0", () => {
    logger.info(`Server running on ${PORT} and ENV ${process.env.NODE_ENV}`);
  });
}

startSever();
