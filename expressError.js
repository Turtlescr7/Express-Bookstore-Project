/** ExpressError extends the normal JS Error so we can easily
 *  add a status when we make an instance of it.
 *
 *  The error-handling middleware will return this.
 */

class ExpressError extends Error {
  constructor(message, status) {
    super(message); // sets this.message automatically
    this.status = status || 500; // default to 500 if no status provided
    Error.captureStackTrace(this, this.constructor); // captures stack trace correctly
  }
}

module.exports = ExpressError;
