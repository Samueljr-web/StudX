const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Provider",
      required: true,
      index: true,
    },
    providerName: { type: String, default: "StudExpress Partner", trim: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },

    from: {
      type: String,
      required: [true, "Departure location is required"],
      trim: true,
    },
    to: {
      type: String,
      required: [true, "Destination is required"],
      trim: true,
    },
    vehicle: { type: String, default: "Car", trim: true },
    loadAllowance: { type: String, default: "1 Box & 1 Bag", trim: true },
    duration: { type: String, trim: true }, // e.g. "8 hours"
    pricePerSeat: {
      type: Number,
      required: [true, "Price per seat is required"],
      min: [0, "Price cannot be negative"],
    },
    totalSeats: {
      type: Number,
      required: [true, "Total seats is required"],
      min: [1, "There must be at least 1 seat"],
    },
    seatsLeft: { type: Number, min: 0 },
    comfortStyle: { type: String, trim: true },
    departureDate: {
      type: Date,
      required: [true, "Departure date is required"],
    },
    departureTime: { type: String, trim: true },
  },
  // id: false drops Mongoose's duplicate `id` virtual, so JSON carries only _id.
  { timestamps: true, id: false }
);

tripSchema.set("toJSON", { virtuals: true });

// Default available seats to the total on creation (arity-0 sync hook for Mongoose 9).
tripSchema.pre("validate", function () {
  if (this.seatsLeft == null) this.seatsLeft = this.totalSeats;
});

module.exports = mongoose.model("Trip", tripSchema);
