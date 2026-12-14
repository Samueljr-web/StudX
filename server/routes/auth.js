const router = require("express").Router();
const { register, login, me } = require("../controllers/auth");
const validate = require("../middleware/validate");
const { registerRules, loginRules } = require("../validators/auth");
const { protect } = require("../middleware/auth");

router.post("/register", validate(registerRules), register);
router.post("/login", validate(loginRules), login);
router.get("/me", protect, me);

module.exports = router;
