const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
	createThumbnail,
	getUserThumbnails,
	getThumbnailById,
	deleteThumbnail,
} = require("../controller/thumbnailController");

router.post("/", protect, createThumbnail);
router.get("/", protect, getUserThumbnails);
router.get("/:id", protect, getThumbnailById);
router.delete("/:id", protect, deleteThumbnail);

module.exports = router;
