const bcrypt = require("bcryptjs");
const User = require("../models/User");

const signup = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		if (!name || !email || !password) {
			return res.status(400).json({ message: "Name, email, and password are required" });
		}

		const existingUser = await User.findOne({ email });

		if (existingUser) {
			return res.status(409).json({ message: "User already exists" });
		}

		const hashedPassword = await bcrypt.hash(password, 10);

		const user = await User.create({
			name,
			email,
			password: hashedPassword,
		});

		req.session.userId = user._id;

		// Save session before sending response
		req.session.save((err) => {
			if (err) {
				return res.status(500).json({ message: "Session save failed", error: err.message });
			}

			return res.status(201).json({ message: "Signup successful" });
		});
	} catch (error) {
		return res.status(500).json({ message: "Signup failed", error: error.message });
	}
};

const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({ message: "Email and password are required" });
		}

		const user = await User.findOne({ email });

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const isMatch = await bcrypt.compare(password, user.password || "");

		if (!isMatch) {
			return res.status(401).json({ message: "Invalid credentials" });
		}

		req.session.userId = user._id;

		// Save session before sending response
		req.session.save((err) => {
			if (err) {
				return res.status(500).json({ message: "Session save failed", error: err.message });
			}

			return res.status(200).json({ message: "Login successful" });
		});
	} catch (error) {
		return res.status(500).json({ message: "Login failed", error: error.message });
	}
};

const logout = (req, res) => {
	req.session.destroy((error) => {
		if (error) {
			return res.status(500).json({ message: "Logout failed" });
		}

		res.clearCookie("connect.sid");
		return res.status(200).json({ message: "Logout successful" });
	});
};

const getMe = async (req, res) => {
	if (!req.session || !req.session.userId) {
		return res.status(401).json({ message: "Not authorized. Please login." });
	}

	try {
		const user = await User.findById(req.session.userId);

		if (!user) {
			return res.status(401).json({ message: "Not authorized. Please login." });
		}

		return res.status(200).json({ user });
	} catch (error) {
		return res.status(500).json({ message: "Failed to fetch user" });
	}
};

module.exports = {
	signup,
	login,
	logout,
	getMe,
};
