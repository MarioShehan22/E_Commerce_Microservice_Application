const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
    {
        date: {
            type: Date,
            default: Date.now
        },
        qty: {
            type: Number,
            default: 1
        },
        product: {
            type: mongoose.Schema.Types.ObjectId, // ✅ Must be ObjectId
            ref: 'Product',                        // ✅ Reference Product collection
            required: true
        },
        user: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('cart', cartSchema);