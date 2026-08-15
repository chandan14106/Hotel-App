const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const upload = require("../config/multer");
const {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} = require("../controller/roomController");

router.get("/", getRooms);
router.get("/:id", getRoomById);
router.post("/", protect, admin, upload.single("image"), createRoom);
router.put("/:id", protect, admin, upload.single("image"), updateRoom);
router.delete("/:id", protect, admin, deleteRoom);

module.exports = router;