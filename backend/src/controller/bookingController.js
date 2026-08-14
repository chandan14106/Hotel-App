const Booking = require("../model/Booking");
const Room = require("../model/Room");

// CREATE booking (logged-in user)
const createBooking = async (req, res) => {
  try {
    const { room, checkIn, checkOut } = req.body;

    const roomData = await Room.findById(room);
    if (!roomData) {
      return res.status(404).json({ message: "Room not found" });
    }
    if (roomData.isBooked) {
      return res.status(400).json({ message: "Room already booked" });
    }

    // calculate total price based on number of nights
    const nights = Math.ceil(
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
    );
    if (nights <= 0) {
      return res.status(400).json({ message: "Invalid check-in/check-out dates" });
    }
    const totalPrice = nights * roomData.price;

    const booking = await Booking.create({
      user: req.user._id,
      room,
      checkIn,
      checkOut,
      totalPrice,
    });

    roomData.isBooked = true;
    await roomData.save();

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET logged-in user's bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate("room");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET all bookings (admin)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user", "name email").populate("room");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CANCEL booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();

    const room = await Room.findById(booking.room);
    if (room) {
      room.isBooked = false;
      await room.save();
    }

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, cancelBooking };