const express = require('express');
const reviewController = require('../controller/ReviewController');

const router = express.Router();

router.get('/find-all', reviewController.loadAllReviews);     // GET  /api/v1/reviews/find-all
router.post('/save', reviewController.saveReview);            // POST /api/v1/reviews/save
router.put('/update/:id', reviewController.updateReview);     // PUT  /api/v1/reviews/update/:id
router.delete('/delete/:id', reviewController.deleteReview);  // DELETE /api/v1/reviews/delete/:id

module.exports = router;