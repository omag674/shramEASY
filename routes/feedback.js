const express = require('express');
const Feedback = require('../models/Feedback');
const router = express.Router();

router.post('/', async (req, res) => {
    const { userId, serviceId, rating, review } = req.body;
    const feedback = new Feedback({ user: userId, service: serviceId, rating, review });
    await feedback.save();
    res.status(201).json({ success: true, feedback });
});

module.exports = router;
