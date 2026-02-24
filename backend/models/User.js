const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	email: {
		type: String,
		required: true,
		unique: true,
	},
	googleId: {
		type: String,
		unique: true,
		sparse: true,
	},
	provider: {
		type: String,
		enum: ["local", "google"],
		default: "local",
	},
	password: {
		type: String,
		required: function () {
			return this.provider === "local";
		},
	},
	createdAt: {
		type: Date,
		default: Date.now,
	},
	updatedAt: {
		type: Date,
		default: Date.now,
	},
});

userSchema.pre("save", function () {
	this.updatedAt = Date.now();
});

module.exports = mongoose.model("User", userSchema);
