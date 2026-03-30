const ProductSchema = require('../model/ProductSchema');

// POST save product
const saveProducts = async (request, response) => {  // ✅ complete the commented out function
    try {
        const product = new ProductSchema({
            description: request.body.description,
            qty: request.body.qty,
            images: request.body.images,
            spec: request.body.spec,
            unitprice: request.body.unitprice,
            productCategory: request.body.productCategory
        });

        const result = await product.save();
        return response.status(201).json({
            message: 'Product saved successfully',
            data: result
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// GET all products (paginated)
const findAllProducts = async (request, response) => {
    const page = parseInt(request.query.page) || 0;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await ProductSchema.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = page * size;

        const data = await ProductSchema.find({})
            .populate('productCategory')   // ✅ populate category details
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

// PUT update product
const updateProduct = async (request, response) => {
    try {
        const updated = await ProductSchema.findByIdAndUpdate(
            request.params.id,
            {
                description: request.body.description,
                qty: request.body.qty,
                images: request.body.images,
                spec: request.body.spec,
                unitprice: request.body.unitprice,
                productCategory: request.body.productCategory
            },
            { new: true }
        );

        if (!updated) {
            return response.status(404).json({ message: 'Product not found' });
        }

        return response.status(200).json({
            message: 'Product updated successfully',
            data: updated
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE product
const deleteProduct = async (request, response) => {
    try {
        const deleted = await ProductSchema.findByIdAndDelete(request.params.id);

        if (!deleted) {
            return response.status(404).json({ message: 'Product not found' });
        }

        return response.status(200).json({ message: 'Product deleted successfully' });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

const findProductById = async (request, response) => {
    try {
        const product = await ProductSchema.findById(request.params.id)
            .populate('productCategory');

        if (!product) {
            return response.status(404).json({
                message: 'Product not found'
            });
        }

        return response.status(200).json(product);

    } catch (e) {
        console.log(e);
        return response.status(500).json({
            message: 'Internal server error',
            error: e.message
        });
    }
};

module.exports = {
    saveProducts,
    findAllProducts,
    updateProduct,
    deleteProduct,
    findProductById
};