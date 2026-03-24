import ContactMessage from "../models/ContactMessage.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email." });
    }

    const savedMessage = await ContactMessage.create({
      name,
      email,
      message
    });

    return res.status(201).json({
      message: "Message received successfully.",
      id: savedMessage._id
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error while saving contact message.",
      error: error.message
    });
  }
};
