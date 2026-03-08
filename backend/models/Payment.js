const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        property: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Property',
        },
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
        },
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: 'inr',
        },
        type: {
            type: String,
            enum: ['booking', 'featured'],
            required: true,
        },
        stripeSessionId: String,
        stripePaymentIntentId: String,
        status: {
            type: String,
            enum: ['pending', 'success', 'failed', 'refunded'],
            default: 'pending',
        },
        description: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
