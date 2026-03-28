const mongoose = require('mongoose');

const productCategorySchema = new mongoose.Schema(
    {
        category: {
            type: String,
            required: true,
            trim: true,
            unique: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('productCategory', productCategorySchema);