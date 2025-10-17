import express from "express";
import Contact from "../models/contactModel.js";

const router = express.Router();

// POST: save message
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;

    const newContact = new Contact({ name, phone, email, message });
    await newContact.save();

    console.log("📩 New contact received:", req.body); // ✅ Debug check
    res.status(201).json({ success: true, message: "Message saved" });
  } catch (err) {
    console.error("Error saving contact:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET: show all messages
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch messages" });
  }
});
// 🗑️ DELETE: Remove a contact message by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    res.status(200).json({ success: true, message: "Message deleted successfully" });
  } catch (err) {
    console.error("Error deleting contact:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
