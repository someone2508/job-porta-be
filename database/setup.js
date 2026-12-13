require("dotenv").config({ quiet: true });
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

async function runSqlFile(connection, fileName) {
  const filePath = path.join(__dirname, fileName);
  const sqlContent = fs.readFileSync(filePath, "utf8");
  await connection.query(sqlContent);
  console.log(`Executed ${fileName}`);
}

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3307,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    allowPublicKeyRetrieval: true,
    multipleStatements: true, // allowed to execute a script which has multiple queries in it.
  });

  try {
    await runSqlFile(connection, "schema.sql");
    await runSqlFile(connection, "seed.sql");
  } catch (error) {
    console.log("[ERROR]: ", error.message);
  } finally {
    await connection.end();
  }
}

setupDatabase().catch((error) => {
  console.log("Database setup failed: ", error.message);
  process.exit(1);
});
