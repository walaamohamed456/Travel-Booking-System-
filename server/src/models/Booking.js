const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tour: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: true },
    departure: { type: mongoose.Schema.Types.ObjectId, ref: "Departure", required: true },
    seats: { type: Number, required: true, min: 1, max: 6 },
    totalPrice: { type: Number, required: true, min: 0 }, // calculated on the server
    status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" },
    cancelledAt: Date,
  },
  { timestamps: true }
);

bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ departure: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
