const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    type: {
        type: String,
        required: [true, 'Product count is required'],
        lowercase: true,
        trim: true
    },
    count: {
        type: Number,
        required: [true, 'Samples count is required'],
        trim: true,
    }
}, {
    timestamps: true
});
module.exports = mongoose.model('Count', contentSchema);
