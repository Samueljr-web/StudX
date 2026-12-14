const router = require("express").Router();
const {
  getProviderBookings,
  createBooking,
} = require("../controllers/booking");
const validate = require("../middleware/validate");
const { createBookingRules } = require("../validators/booking");
const { protect, restrictTo } = require("../middleware/auth");

// A provider's bookings across their own trips (with claim codes).
router.get("/mine", protect, restrictTo("provider"), getProviderBookings);

// Public: book a seat.
router.post("/", validate(createBookingRules), createBooking);

module.exports = router;
