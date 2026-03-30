const CartSchema = require('../model/cartSchema');

// GET all carts (paginated)
const loadAllData = async (req, res) => {
    const page = parseInt(req.query.page) || 0;
    const size = parseInt(req.query.size) || 10;

    try {
        const userId = req.user.userId;
        const role   = req.user.role;

        // ✅ Admin sees all carts, user sees only their own
        const filter = role === 'ROLE_ADMIN' ? {} : { user: userId };

        const totalCountData = await CartSchema.countDocuments(filter);
        const skip = page * size;
        const data = await CartSchema.find(filter).skip(skip).limit(size);

        return res.status(200).json({
            dataList: data,
            count: totalCountData,
            totalPages: Math.ceil(totalCountData / size),
            currentPage: page
        });

    } catch (e) {
        return res.status(500).json({ message: e.message });
    }
};

// POST save cart
const saveCart = async (req, res) => {
    try {
        // check if product already in cart
        const existing = await CartSchema.findOne({
            user: req.user.userId,
            product: req.body.product
        });

        if (existing) {
            existing.qty += req.body.qty || 1;
            await existing.save();

            return res.status(200).json({
                message: 'Cart updated (qty increased)',
                data: existing
            });
        }

        const cart = new CartSchema({
            date: Date.now(),
            qty: req.body.qty || 1,
            product: req.body.product,
            user: req.user.userId
        });

        const savedCart = await cart.save();

        return res.status(201).json({
            message: 'Cart saved successfully',
            data: savedCart
        });

    } catch (e) {
        return res.status(500).json({ message: e.message });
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
                user: request.user.userId,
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