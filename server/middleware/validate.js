const ApiError = require('../utils/ApiError');

/**
 * Runs a validator function against `req.body`. The validator returns an array
 * of human-readable error strings (empty array = valid).
 */
module.exports = (validator) => (req, res, next) => {
  const errors = validator(req.body || {});
  if (errors.length) {
    return next(new ApiError(400, 'Validation failed', errors));
  }
  next();
};
