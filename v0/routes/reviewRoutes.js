const router = require('express').Router();
const { createReview } = require('../../controllers/reviewsController');

router.post('/', createReview);

module.exports = router;