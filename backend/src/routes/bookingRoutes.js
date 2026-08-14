const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
} = require("../controller/bookingController");

router.post("/", protect, createBooking);
router.get("/mybookings", protect, getMyBookings);
router.get("/", protect, getAllBookings);
router.put("/cancel/:id", protect, cancelBooking);

module.exports = router;