const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { upload, cloudinary } = require('../config/cloudinary');

// @route GET /api/properties
router.get('/', optionalAuth, async (req, res) => {
    try {
        const {
            search, type, propertyType, minPrice, maxPrice,
            bedrooms, bathrooms, city, featured, page = 1, limit = 9, sort = '-createdAt',
        } = req.query;

        const query = { status: 'approved' };
        if (search) {
            query.$text = { $search: search };
        }
        if (type) query.type = type;
        if (propertyType) query.propertyType = propertyType;
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }
        if (bedrooms) query.bedrooms = { $gte: Number(bedrooms) };
        if (bathrooms) query.bathrooms = { $gte: Number(bathrooms) };
        if (city) query['location.city'] = { $regex: city, $options: 'i' };
        if (featured === 'true') query.featured = true;

        const skip = (Number(page) - 1) * Number(limit);
        const [properties, total] = await Promise.all([
            Property.find(query)
                .populate('agent', 'name email avatar phone')
                .sort(sort)
                .skip(skip)
                .limit(Number(limit)),
            Property.countDocuments(query),
        ]);

        res.json({
            success: true,
            count: properties.length,
            total,
            totalPages: Math.ceil(total / Number(limit)),
            currentPage: Number(page),
            properties,
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/properties/featured
router.get('/featured', async (req, res) => {
    try {
        const properties = await Property.find({ status: 'approved', featured: true })
            .populate('agent', 'name email avatar phone')
            .sort('-createdAt')
            .limit(8);
        res.json({ success: true, properties });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route GET /api/properties/:id
router.get('/:id', optionalAuth, async (req, res) => {
    try {
        const property = await Property.findById(req.params.id)
            .populate('agent', 'name email avatar phone role')
            .populate({ path: 'reviews', populate: { path: 'user', select: 'name avatar' } });

        if (!property) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

        // Increment views
        property.views += 1;
        await property.save();

        res.json({ success: true, property });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route POST /api/properties
router.post('/', protect, authorize('agent', 'admin'), upload.array('images', 10), async (req, res) => {
    try {
        const images = req.files ? req.files.map((f) => ({ url: f.path, public_id: f.filename })) : [];
        const propertyData = {
            ...req.body,
            images,
            agent: req.user._id,
            status: req.user.role === 'admin' ? 'approved' : 'pending',
            location: JSON.parse(req.body.location || '{}'),
            amenities: JSON.parse(req.body.amenities || '[]'),
            features: JSON.parse(req.body.features || '{}'),
        };

        const property = await Property.create(propertyData);
        res.status(201).json({ success: true, property });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route PUT /api/properties/:id
router.put('/:id', protect, authorize('agent', 'admin'), upload.array('images', 10), async (req, res) => {
    try {
        let property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ success: false, message: 'Property not found' });

        if (property.agent.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const newImages = req.files ? req.files.map((f) => ({ url: f.path, public_id: f.filename })) : [];
        const existingImages = JSON.parse(req.body.existingImages || '[]');
        const updateData = {
            ...req.body,
            images: [...existingImages, ...newImages],
            location: JSON.parse(req.body.location || '{}'),
            amenities: JSON.parse(req.body.amenities || '[]'),
            features: JSON.parse(req.body.features || '{}'),
        };

        property = await Property.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
        res.json({ success: true, property });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route DELETE /api/properties/:id
router.delete('/:id', protect, async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ success: false, message: 'Property not found' });

        if (property.agent.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        // Delete images from Cloudinary
        for (const img of property.images) {
            if (img.public_id) await cloudinary.uploader.destroy(img.public_id);
        }

        await property.deleteOne();
        res.json({ success: true, message: 'Property deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
