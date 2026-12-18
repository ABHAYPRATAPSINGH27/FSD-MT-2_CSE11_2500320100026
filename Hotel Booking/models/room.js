const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, "roomNumber is required"],
    unique: true,
    trim: true,
  },
  roomType: {
    type: String,
    required: [true, "roomType is required"],
    enum: { values: ["Single", "Double", "Deluxe"], message: "roomType must be Single, Double or Deluxe" },
  },
  pricePerNight: {
    type: Number,
    required: [true, "pricePerNight is required"],
    min: [1, "pricePerNight must be greater than 0"],
  },
  capacity: {
    type: Number,
    required: [true, "capacity is required"],
    min: [1, "capacity must be at least 1"],
  },
  amenities: { type: [String], default: [] },
  status: {
    type: String,
    enum: { values: ["Available", "Maintenance"], message: "status must be Available or Maintenance" },
    default: "Available",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Room", roomSchema);
