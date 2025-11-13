/** Database config for Bookstore. */

const { Pool } = require("pg");
const { DB_URI } = require("./config");

const db = new Pool({
  connectionString: DB_URI,
});

// Optional: log errors
db.on("error", (err, client) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});

module.exports = db;
