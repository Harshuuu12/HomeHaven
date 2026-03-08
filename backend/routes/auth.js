const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const passport = require('passport');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Generate JWT
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

// @route POST /api/auth/register
router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }
        try {
            const { name, email, password, role } = req.body;
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ success: false, message: 'Email already registered' });
            }
            const user = await User.create({ name, email, password, role: role === 'agent' ? 'agent' : 'user' });
            const token = generateToken(user._id);
            res.status(201).json({
                success: true,
                token,
                user: { _id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
            });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
);

// @route POST /api/auth/login
router.post(
    '/login',
    [
        body('email').isEmail().withMessage('Valid email required'),
        body('password').notEmpty().withMessage('Password is required'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email }).select('+password');
            if (!user || !(await user.comparePassword(password))) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }
            if (!user.isActive) {
                return res.status(401).json({ success: false, message: 'Account deactivated' });
            }
            const token = generateToken(user._id);
            res.json({
                success: true,
                token,
                user: { _id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
            });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
);

// @route GET /api/auth/me
router.get('/me', protect, async (req, res) => {
    res.json({ success: true, user: req.user });
});

// @route GET /api/auth/google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));

// @route GET /api/auth/google/callback
router.get(
    '/google/callback',
    passport.authenticate('google', { session: false, failureRedirect: `${process.env.CLIENT_URL}/auth/login?error=oauth_failed` }),
    (req, res) => {
        const token = generateToken(req.user._id);
        res.redirect(`${process.env.CLIENT_URL}/auth/callback?token=${token}`);
    }
);

module.exports = router;
