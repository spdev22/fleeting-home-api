const { v4: uuid } = require('uuid');
const reservationService = require('./reservationsService');
const categories = require('../models/Categories');
const ReviewModel = require('../db/ReviewModel');
const Review = require('../models/Review');
const RankedCategory = require('../models/RankedCategory');


const createReview = async (reservationId, type, ranks) => {
    const reservation = await reservationService.getReservation(reservationId);
    console.log(reservation)
    if (!reservation) throw new Error(`Reservation not found: ${reservationId}`);
    if (reservation.state !== 'COMPLETED') throw new Error(`Reservation not in state COMPLETED: ${reservationId}`);
    if (!ranksAreOfTheType(ranks, type)) throw new Error(`Some ranked categories not belong to  the type: ${type}`);

    const rankedCategories = ranks.map(rank => new RankedCategory(uuid(), rank.categoryId, rank));
    const review = new Review(uuid(), rankedCategories, reservation, type);
    ReviewModel.create(review);
    return review;
}


const ranksAreOfTheType = (ranks, type) => {
    const categoriesOfType = categories[type];
    const categoryIds = ranks.map(rank => rank.categoryId);

    return categoriesOfType.every(category => categoryIds.includes(category.id));

}

module.exports = { createReview };
