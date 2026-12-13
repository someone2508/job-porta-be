const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
  disableOfflineQueue: true,
});

redisClient.on("ready", () => {
  console.log("[redis] Connected!");
});

redisClient.on("error", (error) => {
  console.warn(
    `[redis] Unavailable (${
      error.code || error.message
    }). Request will be served from mysql.`
  );
});

function connectRedis() {
  redisClient.connect().catch(() => {});
}

function isRedisReady() {
  return redisClient.isReady;
}

module.exports = {
  redisClient,
  connectRedis,
  isRedisReady,
};
