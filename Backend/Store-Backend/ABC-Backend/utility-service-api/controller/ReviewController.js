const ReviewSchema = require('../model/ReviewSchema');

// GET all reviews (paginated)
const loadAllReviews = async (request, response) => {
    const page = parseInt(request.query.page) || 1;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await ReviewSchema.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = (page - 1) * size;

        const data = await ReviewSchema.find({}).skip(skip).limit(size).exec();

        return response.status(200).json({
            dataList: data,
            count: totalCountData,
            totalPages: totalPages,  // ✅ include totalPages in response
            currentPage: page
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// POST save review
const saveReview = async (request, response) => {
    try {
        const review = new ReviewSchema({
            date: request.body.date || Date.now(),
            review: request.body.review,
            star: request.body.star,
            user: request.body.user,
            product: request.body.product
        });

        const savedReview = await review.save();
        return response.status(201).json({
            message: 'Review saved successfully',
            data: savedReview
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// PUT update review
const updateReview = async (request, response) => {
    try {
        const updatedReview = await ReviewSchema.findByIdAndUpdate(
            request.params.id,
            {
                review: request.body.review,
                star: request.body.star,
                user: request.body.user,
                product: request.body.product,
                date: request.body.date
            },
            { new: true }           // ✅ return updated document
        );

        if (!updatedReview) {
            return response.status(404).json({ message: 'Review not found' });
        }

        return response.status(200).json({
            message: 'Review updated successfully',
            data: updatedReview
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE review
const deleteReview = async (request, response) => {
    try {
        const deletedReview = await ReviewSchema.findByIdAndDelete(request.params.id);

        if (!deletedReview) {
            return response.status(404).json({ message: 'Review not found' });
        }

        return response.status(200).json({ message: 'Review deleted successfully' });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

module.exports = {
    loadAllReviews,
    saveReview,
    updateReview,
    deleteReview
};