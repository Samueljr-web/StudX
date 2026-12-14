const router = require("express").Router();

router.use("/auth", require("./auth"));
router.use("/trips", require("./trip"));
router.use("/bookings", require("./booking"));

module.exports = router;
