const Contact = require("../models/Contact");

/**
 * Submit a contact request
 * POST /api/contact
 */
const submitContact = async (req, res) => {
	try {
		const { name, email, message } = req.body;

		if (!name || !email || !message) {
			return res.status(400).json({
				success: false,
				message: "Name, email, and message are required",
			});
		}

		const contact = await Contact.create({
			name: String(name).trim(),
			email: String(email).trim(),
			message: String(message).trim(),
		});

		return res.status(201).json({
			success: true,
			message: "Contact submitted successfully",
			contactId: contact._id,
		});
	} catch (error) {
		console.error("Contact submission failed:", error.message);
		return res.status(500).json({
			success: false,
			message: "Failed to submit contact",
		});
	}
};

module.exports = {
	submitContact,
};
