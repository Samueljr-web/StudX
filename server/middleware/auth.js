const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const { verifyToken } = require("../utils/token");
const Provider = require("../models/provider");
const Student = require("../models/student");

const MODELS = { provider: Provider, student: Student };

const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    throw new ApiError(401, "Not authenticated. Please log in.");
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new ApiError(401, "Invalid or expired token.");
  }

  const Model = MODELS[decoded.role];
  if (!Model) {
    throw new ApiError(401, "Invalid token.");
  }

  const user = await Model.findById(decoded.id);
  if (!user) {
    throw new ApiError(401, "The account for this token no longer exists.");
  }

  req.user = user;
  req.role = decoded.role;
  next();
});

/**
 * Guards a route so only the listed role(s) may access it.
 * Usage: restrictTo('provider')
 */
const restrictTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.role)) {
      return next(
        new ApiError(403, "You do not have permission to perform this action.")
      );
    }
    next();
  };

module.exports = { protect, restrictTo };
