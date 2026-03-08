const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Property = require('./models/Property');

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Lucknow'];
const states = {
    'Mumbai': 'Maharashtra',
    'Delhi': 'Delhi',
    'Bangalore': 'Karnataka',
    'Hyderabad': 'Telangana',
    'Ahmedabad': 'Gujarat',
    'Chennai': 'Tamil Nadu',
    'Kolkata': 'West Bengal',
    'Pune': 'Maharashtra',
    'Jaipur': 'Rajasthan',
    'Lucknow': 'Uttar Pradesh'
};

const propTypes = ['apartment', 'house', 'villa', 'condo', 'townhouse', 'office', 'shop'];
const buyRent = ['buy', 'rent', 'commercial'];

const titles = [
    'Elegant', 'Sunrise', 'Emerald', 'Royal', 'Modern', 'Spacious', 'Serene', 'Golden', 'Crystal', 'Urban',
    'Grand', 'Vista', 'Meadow', 'Harbor', 'Summit', 'Pacific', 'Majestic', 'Elite', 'Infinity', 'Paradise'
];

const suffixes = [
    'Residency', 'Gardens', 'Heights', 'Villas', 'Plaza', 'Towers', 'Apartments', 'Manor', 'Estate', 'Square'
];

const images = [
    'https://images.unsplash.com/photo-1580587717085-859e261f7962?w=1200&q=80',
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687940-c52af0a0953c?w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6f3ea?w=1200&q=80',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d690a0?w=1200&q=80',
    'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&q=80-House',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80'
];

const seedBulk = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for bulk seeding...');

        const agent = await User.findOne({ role: 'agent' });
        if (!agent) {
            console.error('No agent found! Please run seed.js first.');
            process.exit(1);
        }

        const properties = [];
        for (let i = 0; i < 40; i++) {
            const city = cities[Math.floor(Math.random() * cities.length)];
            const type = buyRent[Math.floor(Math.random() * buyRent.length)];
            const pType = propTypes[Math.floor(Math.random() * propTypes.length)];
            const title = `${titles[Math.floor(Math.random() * titles.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]} ${i + 1}`;

            let price;
            if (type === 'rent') {
                price = Math.floor(Math.random() * 150000) + 20000;
            } else if (type === 'commercial') {
                price = Math.floor(Math.random() * 500000) + 50000;
            } else {
                price = Math.floor(Math.random() * 50000000) + 5000000;
            }

            properties.push({
                title,
                description: `${title} is a beautiful ${pType} located in the prime area of ${city}. It offers modern living with all essential amenities and great connectivity to major hubs.`,
                price,
                type,
                propertyType: pType,
                bedrooms: pType === 'office' || pType === 'shop' ? 0 : Math.floor(Math.random() * 4) + 1,
                bathrooms: Math.floor(Math.random() * 3) + 1,
                area: Math.floor(Math.random() * 3000) + 800,
                location: {
                    address: `${Math.floor(Math.random() * 100) + 1}, Sector ${Math.floor(Math.random() * 20) + 1}`,
                    city,
                    state: states[city],
                    zipCode: (Math.floor(Math.random() * 900000) + 100000).toString(),
                    country: 'India'
                },
                images: [
                    { url: images[Math.floor(Math.random() * images.length)] },
                    { url: images[Math.floor(Math.random() * images.length)] }
                ],
                amenities: ['Power Backup', 'Water Supply', 'Security', 'Parking'].slice(0, Math.floor(Math.random() * 4) + 1),
                features: {
                    parking: true,
                    security: true,
                    pool: Math.random() > 0.7,
                    gym: Math.random() > 0.6,
                    lift: Math.random() > 0.4,
                    garden: Math.random() > 0.5
                },
                status: i < 10 ? 'pending' : 'approved',
                featured: Math.random() > 0.8,
                agent: agent._id
            });
        }

        // Clear existing bulk seeded properties before re-seeding if needed, 
        // or just let them accumulate. Since title has index, we might get duplicates.
        // Let's just delete all properties first for a clean state.
        await Property.deleteMany({});
        await Property.insertMany(properties);
        console.log('40 random properties seeded successfully!');

        process.exit();
    } catch (err) {
        console.error('Bulk seeding error:', err);
        process.exit(1);
    }
};

seedBulk();
