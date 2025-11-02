const express = require('express');
const Provider = require('../models/Provider');
const bcrypt = require('bcrypt');
const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, phone, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const provider = new Provider({ name, email, phone, password: hashedPassword });
    await provider.save();
    res.status(201).json({ success: true, provider });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const provider = await Provider.findOne({ email });
    if (!provider) return res.status(401).json({ success: false });
    const match = await bcrypt.compare(password, provider.password);
    if (!match) return res.status(401).json({ success: false });
    res.json({ success: true, provider });
});

module.exports = router;
