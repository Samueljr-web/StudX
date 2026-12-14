const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const Trip = require("../models/trip");

// POST /api/trips  (provider)
const createTrip = asyncHandler(async (req, res) => {
  const {
    from,
    to,
    pricePerSeat,
    totalSeats,
    departureDate,
    vehicle,
    loadAllowance,
    duration,
    comfortStyle,
    departureTime,
  } = req.body;

  const trip = await Trip.create({
    provider: req.user._id,
    providerName: req.user.name,
    rating: req.user.rating,
    reviews: req.user.reviews,
    from,
    to,
    pricePerSeat,
    totalSeats,
    seatsLeft: totalSeats,
    departureDate,
    vehicle,
    loadAllowance,
    duration,
    comfortStyle,
    departureTime,
  });

  res.status(201).json({ success: true, trip });
});

// GET /api/trips  (public)
const getTrips = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 6));

  const filter = {};
  if (req.query.from) filter.from = new RegExp(req.query.from, "i");
  if (req.query.to) filter.to = new RegExp(req.query.to, "i");
  if (req.query.available === "true") filter.seatsLeft = { $gt: 0 };

  const [trips, total] = await Promise.all([
    Trip.find(filter)
      .sort("-createdAt")
      .skip((page - 1) * limit)
      .limit(limit),
    Trip.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limit) || 1;
  res.json({
    success: true,
    page,
    limit,
    total,
    totalPages,
    hasPrev: page > 1,
    hasNext: page < totalPages,
    count: trips.length,
    trips,
  });
});

// GET /api/trips/mine  (provider)
const getMyTrips = asyncHandler(async (req, res) => {
  const trips = await Trip.find({ provider: req.user._id }).sort("-createdAt");
  res.json({ success: true, count: trips.length, trips });
});

// GET /api/trips/:id  (public)
const getTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);
  if (!trip) throw new ApiError(404, "Trip not found.");
  res.json({ success: true, trip });
});

// DELETE /api/trips/:id  (provider, owner only)
const deleteTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.params.id);
  if (!trip) throw new ApiError(404, "Trip not found.");
  if (!trip.provider || trip.provider.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You can only delete your own trips.");
  }
  await trip.deleteOne();
  res.json({ success: true, message: "Trip deleted." });
});

module.exports = { createTrip, getTrips, getMyTrips, getTrip, deleteTrip };
