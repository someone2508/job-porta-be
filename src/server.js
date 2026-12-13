require("dotenv").config({ quiet: true });

const app = require("./app");
const { testDatabaseConnection } = require("./config/database");
const { connectRedis } = require("./config/redis");

const PORT = Number(process.env.PORT) || 4000;

async function startSever() {
  // process env secret imp

  // database connection
  try {
    await testDatabaseConnection();
    console.log("[MYSQL] connected successfully!");
  } catch (error) {
    console.log("[MYSQL] connection failed: ", error.message || error.code);
    process.exit(1);
  }
  // redis connection
  connectRedis();

  app.listen(PORT, () => {
    console.log(`Server running on https://localhost:${PORT}`);
  });
}

startSever();
