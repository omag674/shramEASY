const express = require('express');
const Payment = require('../models/Payment');
const router = express.Router();

router.post('/', async (req, res) => {
    const { userId, bookingId, amount, method, isEscrow } = req.body;
    const payment = new Payment({ user: userId, booking: bookingId, amount, method, isEscrow });
    await payment.save();
    res.status(201).json({ success: true, payment });
});

module.exports = router;
