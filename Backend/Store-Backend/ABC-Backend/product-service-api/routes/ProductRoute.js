const express = require('express');
const router  = express.Router();
const productController = require('../controller/ProductController');

// ✅ Choose one approach:
const { authenticate, isAdmin } = require('../middleware/auth');        // Approach 1
// const { validateToken, isAdmin } = require('../middleware/keycloak'); // Approach 2

// ✅ Public — anyone can view products
router.get('/find-all', productController.findAllProducts);
// router.get('/find-by-id/:id', productController.findProductById);

// ✅ Protected — must be logged in
router.post('/save',        authenticate, isAdmin, productController.saveProducts);
router.put('/update/:id',   authenticate, isAdmin, productController.updateProduct);
router.delete('/delete/:id',authenticate, isAdmin, productController.deleteProduct);
router.get('/find-by-id/:id', productController.findProductById);

module.exports = router;