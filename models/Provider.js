const mongoose = require('mongoose');

const ProviderSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    phone: String,
    password: String,
    services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }]
});
module.exports = mongoose.model('Provider', ProviderSchema);
