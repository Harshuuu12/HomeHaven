const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { protect } = require('../middleware/auth');

// @route GET /api/reviews/:propertyId
router.get('/:propertyId', async (req, res) => {
    try {
        const reviews = await Review.find({ property: req.params.propertyId })
            .populate('user', 'name avatar')
            .sort('-createdAt');
        res.json({ success: true, reviews });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route POST /api/reviews
router.post('/', protect, async (req, res) => {
    try {
        const { propertyId, rating, comment } = req.body;
        const existing = await Review.findOne({ property: propertyId, user: req.user._id });
        if (existing) {
            existing.rating = rating;
            existing.comment = comment;
            await existing.save();
            return res.json({ success: true, review: existing, message: 'Review updated' });
        }
        const review = await Review.create({ property: propertyId, user: req.user._id, rating, comment });
        const populated = await review.populate('user', 'name avatar');
        res.status(201).json({ success: true, review: populated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route DELETE /api/reviews/:id
router.delete('/:id', protect, async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
        if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }
        await review.deleteOne();
        res.json({ success: true, message: 'Review deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
