const mongoose = require("mongoose");

// One departure = one travel date of a tour, with its own seats
const departureSchema = new mongoose.Schema(
  {
    tour: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: true },
    startDate: { type: Date, required: true },
    totalSeats: { type: Number, required: true, min: 1 },
    seatsAvailable: {
      type: Number,
      min: 0,
      validate: {
        validator: function (v) {
          return v <= this.totalSeats;
        },
        message: "seatsAvailable cannot exceed totalSeats",
      },
    },
  },
  { timestamps: true }
);

// New departures start with all seats available
departureSchema.pre("validate", function () {
  if (this.isNew && this.seatsAvailable === undefined) {
    this.seatsAvailable = this.totalSeats;
  }
});

departureSchema.index({ tour: 1, startDate: 1 }, { unique: true });

module.exports = mongoose.model("Departure", departureSchema);
