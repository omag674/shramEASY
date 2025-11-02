const express = require('express');
const Message = require('../models/Message');
const router = express.Router();

router.post('/', async (req, res) => {
  const msg = await Message.create(req.body);
  res.json(msg);
});

router.get('/booking/:bookingId', async (req, res) => {
  const messages = await Message.find({ booking: req.params.bookingId }).sort({ timestamp: 1 });
  res.json(messages);
});

module.exports = router;
