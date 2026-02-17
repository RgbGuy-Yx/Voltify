const User = require("../models/User");

const protect = async (req, res, next) => {
	if (!req.session || !req.session.userId) {
		return res.status(401).json({ message: "Not authorized. Please login." });
	}

	try {
		const user = await User.findById(req.session.userId);

		if (!user) {
			return res.status(401).json({ message: "Not authorized. Please login." });
		}

		req.user = user;
		return next();
	} catch (error) {
		return res.status(500).json({ message: "Auth check failed" });
	}
};

module.exports = { protect };
