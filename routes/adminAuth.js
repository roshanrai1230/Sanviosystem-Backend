// routes/adminAuth.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// In-memory dummy DB (for development only)
let adminDB = [];

// ✅ REGISTER
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password are required" });

  const exists = adminDB.find((admin) => admin.email === email);
  if (exists) return res.status(400).json({ message: "Admin already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  adminDB.push({ email, password: hashedPassword });

  res.status(201).json({ message: "Admin registered successfully" });
});

// ✅ LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const admin = adminDB.find((a) => a.email === email);
  if (!admin) return res.status(400).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ email }, "your_secret_key", { expiresIn: "1h" });

  res.json({ token });
});

export default router;
