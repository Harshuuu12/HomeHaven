const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const { protect, authorize } = require('../middleware/auth');

const isAdmin = [protect, authorize('admin')];

// @route GET /api/admin/stats
router.get('/stats', isAdmin, async (req, res) => {
    try {
        const [
            totalUsers, totalAgents, totalProperties, pendingProperties,
            totalBookings, totalPayments, recentPayments, propertiesByType,
            monthlyBookings,
        ] = await Promise.all([
            User.countDocuments({ role: 'user' }),
            User.countDocuments({ role: 'agent' }),
            Property.countDocuments({ status: 'approved' }),
            Property.countDocuments({ status: 'pending' }),
            Booking.countDocuments(),
            Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
            Payment.find({ status: 'success' }).sort('-createdAt').limit(5).populate('user', 'name email').populate('property', 'title'),
            Property.aggregate([
                { $match: { status: 'approved' } },
                { $group: { _id: '$type', count: { $sum: 1 } } },
            ]),
            Booking.aggregate([
                {
                    $group: {
                        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { '_id.year': -1, '_id.month': -1 } },
                { $limit: 12 },
            ]),
        ]);

        res.json({
            success: true,
            stats: {
                totalUsers, totalAgents, totalProperties, pendingProperties, totalBookings,
                totalRevenue: totalPayments[0]?.total || 0,
                recentPayments,
                propertiesByType,
                monthlyBookings: monthlyBookings.reverse(),
            },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/admin/users
router.get('/users', isAdmin, async (req, res) => {
    try {
        const { page = 1, limit = 10, role, search } = req.query;
        const query = {};
        if (role) query.role = role;
        if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }];

        const [users, total] = await Promise.all([
            User.find(query).sort('-createdAt').skip((page - 1) * limit).limit(Number(limit)),
            User.countDocuments(query),
        ]);
        res.json({ success: true, users, total, totalPages: Math.ceil(total / limit) });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/admin/users/:id
router.put('/users/:id', isAdmin, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route DELETE /api/admin/users/:id
router.delete('/users/:id', isAdmin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/admin/properties
router.get('/properties', isAdmin, async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const query = status ? { status } : {};
        const [properties, total] = await Promise.all([
            Property.find(query).populate('agent', 'name email').sort('-createdAt').skip((page - 1) * limit).limit(Number(limit)),
            Property.countDocuments(query),
        ]);
        res.json({ success: true, properties, total, totalPages: Math.ceil(total / limit) });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/admin/properties/:id/status
router.put('/properties/:id/status', isAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        const property = await Property.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json({ success: true, property });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/admin/properties/:id/featured
router.put('/properties/:id/featured', isAdmin, async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        property.featured = !property.featured;
        await property.save();
        res.json({ success: true, property });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/admin/payments
router.get('/payments', isAdmin, async (req, res) => {
    try {
        const payments = await Payment.find().sort('-createdAt')
            .populate('user', 'name email')
            .populate('property', 'title');
        res.json({ success: true, payments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
