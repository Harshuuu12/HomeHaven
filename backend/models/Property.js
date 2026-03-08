const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [120, 'Title cannot exceed 120 characters'],
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            maxlength: [3000, 'Description cannot exceed 3000 characters'],
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        type: {
            type: String,
            enum: ['buy', 'rent', 'commercial'],
            required: true,
        },
        propertyType: {
            type: String,
            enum: ['apartment', 'house', 'villa', 'condo', 'townhouse', 'land', 'office', 'shop'],
            required: true,
        },
        bedrooms: {
            type: Number,
            default: 0,
        },
        bathrooms: {
            type: Number,
            default: 0,
        },
        area: {
            type: Number, // sqft
            required: true,
        },
        location: {
            address: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            country: { type: String, default: 'India' },
            zipCode: { type: String },
            lat: { type: Number },
            lng: { type: Number },
        },
        images: [
            {
                url: String,
                public_id: String,
            },
        ],
        amenities: [String],
        features: {
            parking: { type: Boolean, default: false },
            pool: { type: Boolean, default: false },
            gym: { type: Boolean, default: false },
            lift: { type: Boolean, default: false },
            security: { type: Boolean, default: false },
            garden: { type: Boolean, default: false },
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
        featured: {
            type: Boolean,
            default: false,
        },
        views: {
            type: Number,
            default: 0,
        },
        agent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        yearBuilt: Number,
        garage: Number,
        virtualTour: String,
    },
    { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Virtual for reviews
propertySchema.virtual('reviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'property',
});

// Index for search
propertySchema.index({ 'location.city': 1, type: 1, price: 1 });
propertySchema.index({ title: 'text', description: 'text', 'location.city': 'text' });

module.exports = mongoose.model('Property', propertySchema);
