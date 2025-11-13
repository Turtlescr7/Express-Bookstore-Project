const { validate } = require("jsonschema");
const ExpressError = require("../expressError");

function validateSchema(data, schema) {
  const result = validate(data, schema);
  if (!result.valid) {
    const errors = result.errors.map((err) => err.stack);
    throw new ExpressError(errors.join(", "), 400);
  }
}

module.exports = { validateSchema };
