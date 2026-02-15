const express = require("express");
const router = express.Router();
const { signup, login, logout } = require("../controller/Auth_controller");
const { protect } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", protect, logout);

module.exports = router;
