const express = require('express');
const productController = require('../controller/ProductController');
const router = express.Router();

router.get('/find-all', productController.findAllProducts);
router.post('/save', productController.saveProducts);
router.put('/update/:id', productController.updateProduct);
router.delete('/delete/:id', productController.deleteProduct);

module.exports = router;