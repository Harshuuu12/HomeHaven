const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

// @route POST /api/payments/create-checkout
router.post('/create-checkout', protect, async (req, res) => {
    try {
        const { type, propertyId, bookingId } = req.body;

        let amount, description, metadata;

        if (type === 'booking') {
            amount = Number(process.env.STRIPE_BOOKING_FEE) || 50000; // in paise = ₹500
            description = 'Property Visit Booking Fee';
            metadata = { type: 'booking', bookingId, propertyId, userId: req.user._id.toString() };
        } else if (type === 'featured') {
            amount = Number(process.env.STRIPE_FEATURED_FEE) || 100000; // ₹1000
            description = 'Featured Property Listing Fee';
            metadata = { type: 'featured', propertyId, userId: req.user._id.toString() };
        } else {
            return res.status(400).json({ success: false, message: 'Invalid payment type' });
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            line_items: [
                {
                    price_data: {
                        currency: 'inr',
                        unit_amount: amount,
                        product_data: { name: 'HomeHaven', description },
                    },
                    quantity: 1,
                },
            ],
            success_url: `${process.env.CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/payment/cancel`,
            metadata,
            customer_email: req.user.email,
        });

        // Create pending payment record
        await Payment.create({
            user: req.user._id,
            property: propertyId,
            booking: bookingId || undefined,
            amount: amount / 100,
            type,
            stripeSessionId: session.id,
            status: 'pending',
            description,
        });

        res.json({ success: true, url: session.url, sessionId: session.id });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route POST /api/payments/webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;

        await Payment.findOneAndUpdate(
            { stripeSessionId: session.id },
            { status: 'success', stripePaymentIntentId: session.payment_intent }
        );

        if (session.metadata.type === 'booking' && session.metadata.bookingId) {
            await Booking.findByIdAndUpdate(session.metadata.bookingId, { paymentStatus: 'paid', status: 'confirmed' });
        }

        if (session.metadata.type === 'featured' && session.metadata.propertyId) {
            await Property.findByIdAndUpdate(session.metadata.propertyId, { featured: true });
        }
    }

    res.json({ received: true });
});

// @route GET /api/payments
router.get('/', protect, async (req, res) => {
    try {
        const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
        const payments = await Payment.find(filter)
            .populate('property', 'title images location')
            .populate('booking')
            .sort('-createdAt');
        res.json({ success: true, payments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/payments/verify/:sessionId
router.get('/verify/:sessionId', protect, async (req, res) => {
    try {
        let payment = await Payment.findOne({ stripeSessionId: req.params.sessionId })
            .populate('property', 'title images location price')
            .populate('booking');

        if (!payment) {
            return res.status(404).json({ success: false, message: 'Payment not found' });
        }

        // Fallback: If status is still pending, check with Stripe directly
        // This helps if webhooks are delayed or failed in local dev
        if (payment.status === 'pending') {
            const session = await stripe.checkout.sessions.retrieve(req.params.sessionId);

            if (session.payment_status === 'paid') {
                payment.status = 'success';
                payment.stripePaymentIntentId = session.payment_intent;
                await payment.save();

                // Also update related models if needed (mimic webhook logic)
                if (session.metadata.type === 'booking' && session.metadata.bookingId) {
                    await Booking.findByIdAndUpdate(session.metadata.bookingId, {
                        paymentStatus: 'paid',
                        status: 'confirmed'
                    });
                }

                if (session.metadata.type === 'featured' && session.metadata.propertyId) {
                    await Property.findByIdAndUpdate(session.metadata.propertyId, {
                        featured: true
                    });
                }
            } else if (session.status === 'expired') {
                payment.status = 'failed';
                await payment.save();
            }
        }

        res.json({ success: true, payment });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
