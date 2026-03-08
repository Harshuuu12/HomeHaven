const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');
const { upload, cloudinary } = require('../config/cloudinary');

// @route GET /api/users/profile
router.get('/profile', protect, async (req, res) => {
    res.json({ success: true, user: req.user });
});

// @route PUT /api/users/profile
router.put('/profile', protect, upload.single('avatar'), async (req, res) => {
    try {
        const { name, phone } = req.body;
        const updateData = { name, phone };

        if (req.file) {
            // Delete old avatar if exists
            if (req.user.avatar && req.user.avatar.includes('cloudinary')) {
                const publicId = req.user.avatar.split('/').slice(-2).join('/').split('.')[0];
                await cloudinary.uploader.destroy(publicId);
            }
            updateData.avatar = req.file.path;
        }

        const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route POST /api/users/favorites/:propertyId
router.post('/favorites/:propertyId', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const propertyId = req.params.propertyId;

        const isSaved = user.savedProperties.includes(propertyId);
        if (isSaved) {
            user.savedProperties = user.savedProperties.filter((id) => id.toString() !== propertyId);
        } else {
            user.savedProperties.push(propertyId);
        }

        await user.save();
        res.json({ success: true, saved: !isSaved, savedProperties: user.savedProperties });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/users/favorites
router.get('/favorites', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate({
            path: 'savedProperties',
            populate: { path: 'agent', select: 'name email avatar' },
        });
        res.json({ success: true, properties: user.savedProperties });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/users/change-password
router.put('/change-password', protect, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ success: false, message: 'Please provide current and new password' });
        }

        const user = await User.findById(req.user._id).select('+password');
        const isMatch = await user.comparePassword(currentPassword);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Current password is incorrect' });
        }

        user.password = newPassword;
        await user.save();

        res.json({ success: true, message: 'Password changed successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
