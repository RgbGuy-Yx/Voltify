const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
	createThumbnail,
	getUserThumbnails,
	getThumbnailById,
	deleteThumbnail,
	getCommunityThumbnails,
} = require("../controller/thumbnailController");

// Public route - no auth required
router.get("/community", getCommunityThumbnails);

router.post("/", protect, createThumbnail);
router.get("/", protect, getUserThumbnails);
router.get("/:id", protect, getThumbnailById);
router.delete("/:id", protect, deleteThumbnail);

module.exports = router;
