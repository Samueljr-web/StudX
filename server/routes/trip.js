const router = require("express").Router();
const {
  getTrip,
  getTrips,
  getMyTrips,
  createTrip,
  deleteTrip,
} = require("../controllers/trip");
const validate = require("../middleware/validate");
const { createTripRules } = require("../validators/trip");
const { protect, restrictTo } = require("../middleware/auth");

// Public browse.
router.get("/", getTrips);

// A provider's own trips
router.get("/mine", protect, restrictTo("provider"), getMyTrips);
// Public single trip.
router.get("/:id", getTrip);

// Provider-only: add and delete own trips.
router.post(
  "/",
  protect,
  restrictTo("provider"),
  validate(createTripRules),
  createTrip
);
router.delete("/:id", protect, restrictTo("provider"), deleteTrip);

module.exports = router;
