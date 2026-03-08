const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Property = require('../models/Property');
const { protect, authorize } = require('../middleware/auth');

// @route POST /api/bookings
router.post('/', protect, async (req, res) => {
    try {
        const { propertyId, visitDate, visitTime, message } = req.body;

        const property = await Property.findById(propertyId);
        if (!property) return res.status(404).json({ success: false, message: 'Property not found' });

        const booking = await Booking.create({
            property: propertyId,
            user: req.user._id,
            agent: property.agent,
            visitDate,
            visitTime,
            message,
            amount: 500, // booking fee in INR
        });

        const populated = await booking.populate([
            { path: 'property', select: 'title images location price' },
            { path: 'agent', select: 'name email phone' },
        ]);

        res.status(201).json({ success: true, booking: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/bookings (user's bookings)
router.get('/', protect, async (req, res) => {
    try {
        const filter = { user: req.user._id };
        // Agents also see bookings on their properties
        if (req.user.role === 'agent') {
            filter.$or = [{ user: req.user._id }, { agent: req.user._id }];
            delete filter.user;
        }
        if (req.user.role === 'admin') {
            delete filter.user;
        }

        const bookings = await Booking.find(filter)
            .populate('property', 'title images location price')
            .populate('user', 'name email phone')
            .populate('agent', 'name email phone')
            .sort('-createdAt');

        res.json({ success: true, bookings });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/bookings/:id
router.get('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('property', 'title images location price')
            .populate('user', 'name email phone')
            .populate('agent', 'name email phone');

        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/bookings/:id
router.put('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
