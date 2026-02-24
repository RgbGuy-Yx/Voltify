const express = require("express");
const router = express.Router();
const passport = require("passport");
const { signup, login, logout, getMe } = require("../controller/authController");
const { protect } = require("../middleware/authMiddleware");

const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";

router.post("/signup", signup);
router.post("/login", login);

router.get(
	"/google",
	passport.authenticate("google", {
		scope: ["profile", "email"],
	})
);

router.get(
	"/google/callback",
	passport.authenticate("google", { failureRedirect: "/api/auth/google/failure" }),
	(req, res) => {
		req.session.userId = req.user._id;

		req.session.save((error) => {
			if (error) {
				return res.redirect(`${frontendUrl}/login?google=error`);
			}

			return res.redirect(`${frontendUrl}/generate`);
		});
	}
);

router.get("/google/failure", (req, res) => {
	return res.redirect(`${frontendUrl}/login?google=failed`);
});

router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

module.exports = router;

