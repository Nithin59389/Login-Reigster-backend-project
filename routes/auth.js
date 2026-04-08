const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user"); // make sure path is correct
const protect = require("../middleware/auth"); // JWT middleware

const router = express.Router();

// 🔐 Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// ✅ REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // ✅ Check required fields
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  try {
    // ✅ Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔹 Hash password (your code goes here)
    const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password.trim(), salt);

    // 🔹 Create user in DB
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // hashed password saved
    });

    // ✅ Return user info + token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // ✅ Check required fields
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  try {
    // ✅ Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔹 Hash password (your code goes here)
    const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password.trim(), salt);

    // 🔹 Create user in DB
    const user = await User.create({
      name,
      email,
      password: hashedPassword, // hashed password saved
    });

    // ✅ Return user info + token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ LOGIN

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const emailLower = email.toLowerCase();

  console.log(" Email from frontend:", emailLower);

  const user = await User.findOne({ email: emailLower });

  console.log(" User from DB:", user);

  if (!user) {
    console.log(" User not found");
    return res.status(400).json({ message: "Login failed" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  console.log(" Password match:", isMatch);

  if (!isMatch) {
    console.log(" Password wrong");
    return res.status(400).json({ message: "Login failed" });
  }

  console.log(" Login success");
  res.json({ message: "Login success" });
});
// ✅ Protected route example
router.get("/dashboard", protect, async (req, res) => {
  res.json({ message: `Hello ${req.user.name}` });
});

module.exports = router;