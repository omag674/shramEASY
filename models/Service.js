const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    title: String,
    category: String,
    location: String,
    skillLevel: String,
    price: Number,
    availability: [Date],
    ratings: [Number]
});

module.exports = mongoose.model('Service', ServiceSchema);
