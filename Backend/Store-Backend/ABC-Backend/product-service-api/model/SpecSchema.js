const mongoose = require('mongoose');

const specSchema = new mongoose.Schema(
    {
        spec: {
            type: String,
            required: true,
            trim: true
        },
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('spec', specSchema);