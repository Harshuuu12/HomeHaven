const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
const Property = require('./models/Property');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({ email: 'agent@homehaven.com' });
        await Property.deleteMany({});

        // Create an agent
        const agent = await User.create({
            name: 'Harsh Sharma',
            email: 'agent@homehaven.com',
            password: 'agent123',
            role: 'agent',
            phone: '+91 98765 43210',
            avatar: '',
            isActive: true
        });

        console.log('Agent created:', agent.email);

        const properties = [
            {
                title: 'Luxurious 4BHK Villa with Private Pool',
                description: 'Experience ultimate luxury in this stunning 4BHK villa located in the heart of South Delhi. Featuring a private pool, landscaped garden, and modern interior design.',
                price: 85000000,
                type: 'buy',
                propertyType: 'villa',
                bedrooms: 4,
                bathrooms: 5,
                area: 4500,
                location: {
                    address: '8, Golf Links Estates',
                    city: 'New Delhi',
                    state: 'Delhi',
                    zipCode: '110003',
                    country: 'India'
                },
                images: [
                    { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80' },
                    { url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80' }
                ],
                amenities: ['Private Pool', 'Gym', 'Home Theater', 'Solar Panels'],
                features: { pool: true, gym: true, security: true, garden: true },
                status: 'approved',
                featured: true,
                agent: agent._id
            },
            {
                title: 'Modern 2BHK Apartment in Gachibowli',
                description: 'Bright and airy 2BHK apartment perfect for working professionals. Located near IT hubs with excellent connectivity and amenities.',
                price: 75000,
                type: 'rent',
                propertyType: 'apartment',
                bedrooms: 2,
                bathrooms: 2,
                area: 1250,
                location: {
                    address: 'Flat 402, Sunshine Heights',
                    city: 'Hyderabad',
                    state: 'Telangana',
                    zipCode: '500032',
                    country: 'India'
                },
                images: [
                    { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80' }
                ],
                amenities: ['Clubhouse', 'Power Backup', 'Play Area'],
                features: { lift: true, security: true, parking: true },
                status: 'approved',
                featured: true,
                agent: agent._id
            },
            {
                title: 'Skyline View Penthouse',
                description: 'Stunning 3BHK penthouse with panoramic views of the Mumbai skyline. Wrap-around balcony and premium finishes throughout.',
                price: 120000000,
                type: 'buy',
                propertyType: 'condo',
                bedrooms: 3,
                bathrooms: 3,
                area: 2800,
                location: {
                    address: 'A-42, Sky Tower, Worli',
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    zipCode: '400018',
                    country: 'India'
                },
                images: [
                    { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80' }
                ],
                amenities: ['Rooftop Garden', 'Sky Lounge', 'Concierge'],
                features: { security: true, lift: true, parking: true },
                status: 'approved',
                featured: true,
                agent: agent._id
            },
            {
                title: 'Premium Office Space in BKC',
                description: 'Fully furnished 2000 sqft office space in the prime business district of BKC. Ideal for startups and established firms.',
                price: 250000,
                type: 'commercial',
                propertyType: 'office',
                bedrooms: 0,
                bathrooms: 2,
                area: 2000,
                location: {
                    address: 'Unit 1201, One BKC',
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    zipCode: '400051',
                    country: 'India'
                },
                images: [
                    { url: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1200&q=80' }
                ],
                amenities: ['High-speed Internet', 'Conference Rooms', 'Cafeteria'],
                features: { security: true, lift: true, parking: true },
                status: 'approved',
                featured: false,
                agent: agent._id
            }
        ];

        await Property.create(properties);
        console.log('Sample properties seeded successfully!');

        process.exit();
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seedData();
