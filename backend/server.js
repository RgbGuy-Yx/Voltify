const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

dotenv.config({ path: path.resolve(__dirname, ".env") });

const authRoutes = require("./routes/authRoutes");
const thumbnailRoutes = require("./routes/thumbnailRoute");
const userRoutes = require("./routes/UserRoutes");
const contactRoutes = require("./routes/contactRoutes");
const { protect } = require("./middleware/authMiddleware");

const { connectDB } = require("./config/db");

const app = express();

connectDB();

app.use(
	cors({
		origin: "http://localhost:5173",
		credentials: true,
	})
);

// Parse JSON bodies
app.use(express.json());

app.use(
	session({
		secret: process.env.SESSION_SECRET || "dev_secret",
		resave: false,
		saveUninitialized: false,
		store: MongoStore.create({
			mongoUrl: process.env.MONGO_URI,
		}),
		cookie: {
			httpOnly: true,
			secure: false,
			sameSite: "lax",
			maxAge: 1000 * 60 * 60 * 24,
		},
	})
);

const passport = require("passport");
require("./config/passport");

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", authRoutes);
app.use("/api/thumbnails", thumbnailRoutes);
app.use("/api", userRoutes);
app.use("/api/contact", contactRoutes);

app.get("/api/protected", protect, (req, res) => {
	res.status(200).json({ message: "Access granted", user: req.user });
});

app.get("/", (req, res) => {
	res.send("Voltify API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
