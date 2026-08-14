const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ["Single", "Double", "Deluxe", "Suite"],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
  },
  isBooked: {
    type: Boolean,
    default: false,
  },
  image: {
    type: String, // image URL
  },
}, { timestamps: true });

module.exports = mongoose.model("Room", roomSchema);