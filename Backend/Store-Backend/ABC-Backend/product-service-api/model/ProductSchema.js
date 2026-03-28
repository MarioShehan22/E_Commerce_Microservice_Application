const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        description: {
            type: String,
            required: true,
            trim: true
        },
        qty: {
            type: Number,
            required: true,
            min: [0, 'Quantity cannot be negative']
        },
        images: {
            type: [String],
            required: true
        },
        spec: {
            type: [String],
            required: true
        },
        unitprice: {
            type: Number,
            required: true,
            min: [0, 'Price cannot be negative']
        },
        productCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'productCategory',
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('product', productSchema);