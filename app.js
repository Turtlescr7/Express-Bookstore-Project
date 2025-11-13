/** Express app for Bookstore */

const express = require("express");
const app = express();

const bookRoutes = require("./routes/books");
const ExpressError = require("./expressError");

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/books", bookRoutes);

/** 404 handler */
app.use(function (req, res, next) {
  const err = new ExpressError("Not Found", 404);
  return next(err);
});

/** General error handler */
app.use(function (err, req, res, next) {
  // Default status to 500 if not set
  const status = err.status || 500;

  // Return consistent JSON response
  return res.status(status).json({
    status: status,
    message: err.message,
  });
});

module.exports = app;
