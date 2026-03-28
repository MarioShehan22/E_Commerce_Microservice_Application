const ProductCategory = require('../model/ProductCategorySchema');

// POST save category
const saveData = async (request, response) => {
    try {
        const category = new ProductCategory({
            category: request.body.category
        });

        const result = await category.save();
        return response.status(201).json({
            message: 'Category saved successfully',
            data: result
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// GET all categories (paginated)
const loadAllData = async (request, response) => {
    const page = parseInt(request.query.page) || 0;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await ProductCategory.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = page * size;

        const data = await ProductCategory.find({}).skip(skip).limit(size).exec();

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

// PUT update category
const updateData = async (request, response) => {
    try {
        const updated = await ProductCategory.findByIdAndUpdate(
            request.params.id,
            { category: request.body.category },
            { new: true }
        );

        if (!updated) {
            return response.status(404).json({ message: 'Category not found' });
        }

        return response.status(200).json({
            message: 'Category updated successfully',
            data: updated
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE category
const deleteData = async (request, response) => {
    try {
        const deleted = await ProductCategory.findByIdAndDelete(request.params.id);

        if (!deleted) {
            return response.status(404).json({ message: 'Category not found' });
        }

        return response.status(200).json({ message: 'Category deleted successfully' });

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