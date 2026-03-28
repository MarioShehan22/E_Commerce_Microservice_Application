const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        date: {
            type: Date,
            required: true,
            default: Date.now
        },
        review: {
            type: String,
            required: true,
            trim: true,
            minlength: [3, 'Review must be at least 3 characters']
        },
        star: {
            type: Number,
            required: true,
            min: [1, 'Minimum star rating is 1'],
            max: [5, 'Maximum star rating is 5']
        },
        user: {
            type: String,
            required: true,
            trim: true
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

module.exports = mongoose.model('review', reviewSchema);