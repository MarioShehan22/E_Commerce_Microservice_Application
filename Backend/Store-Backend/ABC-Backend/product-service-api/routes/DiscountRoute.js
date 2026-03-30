const express = require('express');
const router  = express.Router();
const discountController = require('../controller/DiscountController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/find-all',         authenticate, discountController.loadAllData);
router.post('/create',          authenticate, isAdmin, discountController.saveData);
router.put('/update/:id',       authenticate, isAdmin, discountController.updateData);
router.delete('/delete/:id',    authenticate, isAdmin, discountController.deleteData);

module.exports = router;