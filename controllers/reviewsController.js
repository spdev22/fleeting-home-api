const reviewsService = require('../services/reviewsService');

const createReview = async (req, res) => {
    const { reservationId, type, ranks } = req.body;
    const result = await reviewsService.createReview(reservationId, type, ranks);

    return res.status(201).json(result);
}

module.exports = { createReview };