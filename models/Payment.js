const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
    amount: Number,
    method: String,
    status: { type: String, enum: ['initiated', 'completed', 'failed'], default: 'initiated' },
    isEscrow: { type: Boolean, default: false }
});

module.exports = mongoose.model('Payment', PaymentSchema);
