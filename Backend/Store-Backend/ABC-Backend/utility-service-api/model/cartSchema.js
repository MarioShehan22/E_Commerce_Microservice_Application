const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
    {
        date: {
            type: Date,
            required: true,
            default: Date.now
        },
        qty: {
            type: Number,
            required: true,
            min: [1, 'Quantity must be at least 1']
        },
        user: {
            type: Number,
            required: true
        },
        product: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('cart', cartSchema);