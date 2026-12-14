const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const env = require("../config/env");
const Trip = require("../models/trip");
const Booking = require("../models/booking");

// POST /api/bookings  (public)
const createBooking = asyncHandler(async (req, res) => {
  const { tripId, passengerName, phone, emergencyContact } = req.body;
  const seats = req.body.seats || 1;

  const trip = await Trip.findById(tripId);
  if (!trip) throw new ApiError(404, "Trip not found.");
  if (trip.seatsLeft < seats) {
    throw new ApiError(
      400,
      `Only ${trip.seatsLeft} seat(s) left on this trip.`
    );
  }

  // Reserve the seats atomically so a trip can't be oversold under load.
  const reserved = await Trip.findOneAndUpdate(
    { _id: trip._id, seatsLeft: { $gte: seats } },
    { $inc: { seatsLeft: -seats } },
    { returnDocument: "after" }
  );
  if (!reserved) {
    throw new ApiError(409, "Those seats were just taken. Please try again.");
  }

  const ticketPrice = reserved.pricePerSeat * seats;
  const serviceFee = env.serviceFee;
  const total = ticketPrice + serviceFee;

  try {
    const booking = await Booking.create({
      trip: reserved._id,
      passengerName,
      phone,
      emergencyContact,
      seats,
      ticketPrice,
      serviceFee,
      total,
    });
    res.status(201).json({ success: true, booking });
  } catch (err) {
    // Release the reserved seats if the booking failed to persist.
    await Trip.findByIdAndUpdate(reserved._id, { $inc: { seatsLeft: seats } });
    throw err;
  }
});

// GET /api/bookings/mine  (provider)
const getProviderBookings = asyncHandler(async (req, res) => {
  const tripIds = await Trip.find({ provider: req.user._id }).distinct("_id");
  const bookings = await Booking.find({ trip: { $in: tripIds } })
    .populate("trip", "from to departureDate departureTime")
    .sort("-createdAt");
  res.json({ success: true, count: bookings.length, bookings });
});

module.exports = { createBooking, getProviderBookings };
