const mongoose = require("mongoose");
const { randomBytes } = require("crypto");

// Human-friendly claim code, e.g. "SX-7F3K9Q" (no ambiguous 0/O/1/I/L chars).
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function generateBookingCode() {
  const bytes = randomBytes(6);
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `SX-${code}`;
}

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      unique: true,
      index: true,
      uppercase: true,
      trim: true,
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
      required: true,
      index: true,
    },
    passengerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    emergencyContact: { type: String, required: true, trim: true },
    seats: { type: Number, default: 1, min: 1 },
    ticketPrice: { type: Number, required: true, min: 0 },
    serviceFee: { type: Number, default: 150, min: 0 },
    total: { type: Number, required: true, min: 0 },
  },
  { timestamps: true, id: false }
);

// Assign a code before validation so the required/unique checks see it.
bookingSchema.pre("validate", function () {
  if (!this.bookingCode) this.bookingCode = generateBookingCode();
});

bookingSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Booking", bookingSchema);
