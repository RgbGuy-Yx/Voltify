const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const authRoutes = require("./routes/authRoutes");
const { protect } = require("./middleware/authMiddleware");

const { connectDB } = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use(
	session({
		secret: process.env.SESSION_SECRET || "change_this_secret",
		resave: false,
		saveUninitialized: false,
		store: MongoStore.create({
			mongoUrl: process.env.MONGO_URI,
		}),
		cookie: {
			httpOnly: true,
			maxAge: 1000 * 60 * 60 * 24,
		},
	})
);

app.use("/api/auth", authRoutes);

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
