const CartSchema = require('../model/cartSchema');

// GET all carts (paginated)
const loadAllData = async (request, response) => {
    const page = parseInt(request.query.page) || 0;
    const size = parseInt(request.query.size) || 10;

    try {
        const totalCountData = await CartSchema.countDocuments();
        const totalPages = Math.ceil(totalCountData / size);
        const skip = page * size;

        const data = await CartSchema.find({}).skip(skip).limit(size).exec();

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

// POST save cart
const saveCart = async (request, response) => {
    try {
        const cart = new CartSchema({
            date: request.body.date || Date.now(),
            qty: request.body.qty,
            user: request.body.user,
            product: request.body.product
        });

        const savedCart = await cart.save();
        return response.status(201).json({
            message: 'Cart saved successfully',
            data: savedCart
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// PUT update cart
const updateCart = async (request, response) => {
    try {
        const updatedCart = await CartSchema.findByIdAndUpdate(
            request.params.id,
            {
                qty: request.body.qty,
                product: request.body.product,
                user: request.body.user,
                date: request.body.date
            },
            { new: true }           // ✅ return updated document
        );

        if (!updatedCart) {
            return response.status(404).json({ message: 'Cart not found' });
        }

        return response.status(200).json({
            message: 'Cart updated successfully',
            data: updatedCart
        });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

// DELETE cart
const deleteCart = async (request, response) => {
    try {
        const deletedCart = await CartSchema.findByIdAndDelete(request.params.id);

        if (!deletedCart) {
            return response.status(404).json({ message: 'Cart not found' });
        }

        return response.status(200).json({ message: 'Cart deleted successfully' });

    } catch (e) {
        console.log(e);
        return response.status(500).json({ message: 'Internal server error', error: e.message });
    }
};

module.exports = {
    loadAllData,
    saveCart,
    updateCart,
    deleteCart
};