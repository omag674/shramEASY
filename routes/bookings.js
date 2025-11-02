const express = require('express');
const Booking = require('../models/Booking');
const router = express.Router();

router.post('/', async (req, res) => {
    const { userId, serviceId, type, date, price } = req.body;
    const booking = new Booking({ user: userId, service: serviceId, type, date, price });
    await booking.save();
    res.status(201).json({ success: true, booking });
});

module.exports = router;
