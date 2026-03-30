const express = require('express');
const router  = express.Router();
const reviewController = require('../controller/ReviewController');
const { authenticate } = require('../middleware/auth');

// ✅ Anyone can read reviews
router.get('/find-all',     reviewController.loadAllReviews);

// ✅ Must be logged in to write reviews
router.post('/save',        authenticate, reviewController.saveReview);
router.put('/update/:id',   authenticate, reviewController.updateReview);
router.delete('/delete/:id',authenticate, reviewController.deleteReview);

module.exports = router;