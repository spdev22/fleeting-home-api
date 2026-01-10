class Review {

    constructor(id, rankedCategories, reservation, entityTarget) {
        this.id = id;
        this.rankedCategories = rankedCategories;
        this.reservation = reservation;
        this.entityTarget = entityTarget;
        this.createdAt = new Date();
    }
}

module.exports = Review;