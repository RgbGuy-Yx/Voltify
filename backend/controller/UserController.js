const Thumbnail = require("../models/Thumbnail");
const mongoose = require("mongoose");

exports.getAllThumbnails = async (req, res) => {
	try {
		const thumbnails = await Thumbnail.find()
			.sort({ createdAt: -1 })
			.limit(50)
			.select("title style aspect_ratio color_scheme image_url createdAt");

		return res.status(200).json({
			success: true,
			thumbnails,
		});
	} catch (error) {
		console.error("Error fetching community thumbnails:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to fetch community thumbnails",
		});
	}
};

exports.getUserThumbnailsById = async (req, res) => {
	try {
		const { userId } = req.params;

		if (!mongoose.Types.ObjectId.isValid(userId)) {
			return res.status(400).json({
				success: false,
				message: "Invalid userId",
			});
		}

		const thumbnails = await Thumbnail.find({ userId })
			.sort({ createdAt: -1 })
			.limit(50)
			.select("title style aspect_ratio color_scheme image_url createdAt");

		return res.status(200).json({
			success: true,
			thumbnails,
		});
	} catch (error) {
		console.error("Error fetching user thumbnails by userId:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to fetch user thumbnails",
		});
	}
};
