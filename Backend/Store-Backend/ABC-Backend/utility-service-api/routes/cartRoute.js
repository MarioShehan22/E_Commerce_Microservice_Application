const express = require('express');
const cartController = require('../controller/CartController');

const router = express.Router();

router.get('/find-all', cartController.loadAllData);      // GET  /api/v1/cart/find-all
router.post('/save', cartController.saveCart);            // POST /api/v1/cart/save
router.put('/update/:id', cartController.updateCart);     // PUT  /api/v1/cart/update/:id
router.delete('/delete/:id', cartController.deleteCart);  // DELETE /api/v1/cart/delete/:id

module.exports = router;