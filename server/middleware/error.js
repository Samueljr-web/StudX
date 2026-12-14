const ApiError = require('../utils/ApiError');
const env = require('../config/env');

/** Catch-all for unmatched routes -> forwards a 404 to the error handler. */
const notFound = (req, res, next) =>
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));

/** Central error handler. Normalizes common Mongoose/JWT errors into clean JSON. */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let error = err;

  // Invalid Mongo ObjectId.
  if (err.name === 'CastError') {
    error = new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  }

  // Duplicate unique key (e.g. email already registered).
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || { field: '' })[0];
    error = new ApiError(409, `${field} already in use.`);
  }

  // Mongoose schema validation.
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    error = new ApiError(400, 'Validation failed', details);
  }

  const statusCode = error.statusCode || 500;
  const body = {
    success: false,
    message: error.message || 'Internal server error',
  };
  if (error.details) body.errors = error.details;
  if (env.nodeEnv !== 'production' && statusCode === 500) body.stack = err.stack;

  if (statusCode >= 500) console.error(err);

  res.status(statusCode).json(body);
};

module.exports = { notFound, errorHandler };
