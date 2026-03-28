const express = require('express');
const productCategoryController = require('../controller/ProductCategoryController');
const router = express.Router();

router.get('/find-all', productCategoryController.loadAllData);
router.post('/create', productCategoryController.saveData);
router.put('/update/:id', productCategoryController.updateData);
router.delete('/delete/:id', productCategoryController.deleteData);

module.exports = router;