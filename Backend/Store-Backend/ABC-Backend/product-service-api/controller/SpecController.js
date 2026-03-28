const Spec = require('../model/SpecSchema');

// POST save spec
const saveData = async (request, response) => {
    try {
        const spec = new Spec({
            spec: request.body.spec,
            productId: request.body.productId
        });

        const result = await spec.save();
        return response.status(201).json({
            message: 'Spec saved successfully',
            data: result
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// GET all specs (paginated)
const loadAllData = async (request, response) => {
    const page = parseInt(request.query.page) || 0;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await Spec.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = page * size;

        const data = await Spec.find({})
            .populate('productId')   // ✅ populate product details
            .skip(skip)
            .limit(size)
            .exec();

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

// PUT update spec
const updateData = async (request, response) => {
    try {
        const updated = await Spec.findByIdAndUpdate(
            request.params.id,
            {
                spec: request.body.spec,
                productId: request.body.productId
            },
            { new: true }
        );

        if (!updated) {
            return response.status(404).json({ message: 'Spec not found' });
        }

        return response.status(200).json({
            message: 'Spec updated successfully',
            data: updated
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE spec
const deleteData = async (request, response) => {
    try {
        const deleted = await Spec.findByIdAndDelete(request.params.id);

        if (!deleted) {
            return response.status(404).json({ message: 'Spec not found' });
        }

        return response.status(200).json({ message: 'Spec deleted successfully' });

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