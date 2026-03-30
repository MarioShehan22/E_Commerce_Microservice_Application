const express = require('express');
const router  = express.Router();
const cartController = require('../controller/CartController');
const { authenticate, isOwner } = require('../middleware/auth');

// ✅ User can only see their own cart
router.get('/find-all',     authenticate, cartController.loadAllData);
router.post('/save',        authenticate, cartController.saveCart);
router.put('/update/:id',   authenticate, cartController.updateCart);
router.delete('/delete/:id',authenticate, cartController.deleteCart);

module.exports = router;