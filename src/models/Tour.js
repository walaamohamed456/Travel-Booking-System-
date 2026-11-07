const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 }, // price per person
    durationDays: { type: Number, required: true, min: 1 },
    nights: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: ["international", "domestic", "last-minute"],
      default: "international",
    },
    destination: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    location: { lat: Number, lng: Number }, // used for the weather widget
    images: [String],
    itinerary: [{ day: Number, title: String, description: String }],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

tourSchema.index({ title: "text", destination: "text", country: "text" });
tourSchema.index({ category: 1, price: 1 });

module.exports = mongoose.model("Tour", tourSchema);
