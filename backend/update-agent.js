const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const updateAgent = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB...');

        const agent = await User.findOne({ email: 'agent@homehaven.com' });
        if (agent) {
            agent.name = 'Harsh Sharma';
            agent.avatar = '';
            await agent.save();
            console.log('Agent profile updated successfully: Harsh Sharma');
        } else {
            console.log('Agent account not found.');
        }

        process.exit();
    } catch (err) {
        console.error('Update error:', err);
        process.exit(1);
    }
};

updateAgent();
