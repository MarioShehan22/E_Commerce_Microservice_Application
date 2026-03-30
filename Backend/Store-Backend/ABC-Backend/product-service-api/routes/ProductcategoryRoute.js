const express = require('express');
const router  = express.Router();
const productCategoryController = require('../controller/ProductCategoryController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/find-all',         productCategoryController.loadAllData);
router.post('/create',          authenticate, isAdmin, productCategoryController.saveData);
router.put('/update/:id',       authenticate, isAdmin, productCategoryController.updateData);
router.delete('/delete/:id',    authenticate, isAdmin, productCategoryController.deleteData);

module.exports = router;