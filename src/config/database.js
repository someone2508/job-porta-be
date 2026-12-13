const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: 0, // no limit on waiting requests
  timezone: "Z", // UTC
  allowPublicKeyRetrieval: true,
});

async function testDatabaseConnection() {
  const connection = await pool.getConnection();

  try {
    await connection.ping(); // always give the connection back to the pool
  } finally {
    connection.release();
  }
}

module.exports = {
  pool,
  testDatabaseConnection,
};
