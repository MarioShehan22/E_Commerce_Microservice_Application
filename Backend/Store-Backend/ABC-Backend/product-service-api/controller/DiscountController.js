const Discount = require('../model/DiscountSchema');

// POST save discount
const saveData = async (request, response) => {  // ✅ fix: must be async
    try {
        const discount = new Discount({           // ✅ fix: was calling Discount.save() directly
            discountTitle: request.body.discountTitle,
            discountType: request.body.discountType,
            discount: request.body.discount,
            productId: request.body.productId,
        });

        const result = await discount.save();     // ✅ fix: save the instance not the model
        return response.status(201).json({
            message: 'Discount saved successfully',
            data: result
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// GET all discounts (paginated)
const loadAllData = async (request, response) => {
    const page = parseInt(request.query.page) || 0;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await Discount.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = page * size;

        const data = await Discount.find({}).skip(skip).limit(size).exec();

        return response.status(200).json({
            dataList: data,
            count: totalCountData,
            totalPages: totalPages,
            currentPage: page
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// PUT update discount
const updateData = async (request, response) => {
    try {
        const updated = await Discount.findByIdAndUpdate(
            request.params.id,
            {
                discountTitle: request.body.discountTitle,
                discountType: request.body.discountType,
                discount: request.body.discount,
                productId: request.body.productId
            },
            { new: true }
        );

        if (!updated) {
            return response.status(404).json({ message: 'Discount not found' });
        }

        return response.status(200).json({
            message: 'Discount updated successfully',
            data: updated
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE discount
const deleteData = async (request, response) => {
    try {
        const deleted = await Discount.findByIdAndDelete(request.params.id);

        if (!deleted) {
            return response.status(404).json({ message: 'Discount not found' });
        }

        return response.status(200).json({ message: 'Discount deleted successfully' });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

module.exports = {
    saveData,
    loadAllData,
    updateData,
    deleteData
};