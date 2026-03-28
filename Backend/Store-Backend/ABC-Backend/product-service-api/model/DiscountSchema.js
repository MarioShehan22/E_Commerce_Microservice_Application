const mongoose = require('mongoose');

const discountSchema = new mongoose.Schema(
    {
        discountTitle: {
            type: String,
            required: true,
            trim: true
        },
        discountType: {
            type: String,
            required: true,
            enum: ['PERCENTAGE', 'FIXED'],
            trim: true
        },
        discount: {
            type: Number,
            required: true,
            min: [0, 'Discount cannot be negative']
        },
        productId: {
            type: String,
            required: true,
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('discount', discountSchema);