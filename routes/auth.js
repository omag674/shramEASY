const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registration Route
router.post('/register', async (req, res) => {
  const { username, password, name, email, phone } = req.body;
  if (!username || !password || !name || !email || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    // Check for duplicate username or email
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ error: "Username or email already exists" });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hash, name, email, phone });
    await user.save();
    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(400).json({ error: err.message || 'Registration failed - invalid data' });
  }
});