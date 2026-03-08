const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB...');

        const email = 'admin@homehaven.com';
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log('Admin already exists. Updating role to admin and resetting password...');
            existingAdmin.role = 'admin';
            existingAdmin.password = 'cbpatel123';
            await existingAdmin.save();
            console.log('Admin updated successfully.');
        } else {
            await User.create({
                name: 'System Admin',
                email: email,
                password: 'cbpatel123',
                role: 'admin',
                isActive: true
            });
            console.log('Admin user created successfully!');
        }

        console.log('\n--- Admin Credentials ---');
        console.log('Email: admin@homehaven.com');
        console.log('Password: cbpatel123');
        console.log('-------------------------\n');

        process.exit();
    } catch (err) {
        console.error('Error creating admin:', err);
        process.exit(1);
    }
};

createAdmin();
