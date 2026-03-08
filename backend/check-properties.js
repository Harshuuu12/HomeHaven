const mongoose = require('mongoose');
require('dotenv').config();
const Property = require('./models/Property');

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        const count = await Property.countDocuments();
        const statuses = await Property.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);
        const properties = await Property.find().limit(5).select('title status price');
        console.log(JSON.stringify({ count, statuses, properties }, null, 2));
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
