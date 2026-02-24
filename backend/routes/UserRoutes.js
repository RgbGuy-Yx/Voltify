const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
	getAllThumbnails,
	getUserThumbnailsById,
} = require("../controller/UserController");

router.get("/thumbnails/community", protect, getAllThumbnails);
router.get("/users/:userId/thumbnails", protect, getUserThumbnailsById);

module.exports = router;
