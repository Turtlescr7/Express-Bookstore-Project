/** Common config for Bookstore */

require("dotenv").config();

let DB_URI;

if (process.env.NODE_ENV === "test") {
  // Use test database
  DB_URI = process.env.DATABASE_URL || "postgresql:///books_test";
} else {
  // Use production/development database
  DB_URI = process.env.DATABASE_URL || "postgresql:///books";
}

module.exports = { DB_URI };
