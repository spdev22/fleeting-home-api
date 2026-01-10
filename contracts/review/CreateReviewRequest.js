class CreateReviewRequest {
    constructor(reservationId, type, ranks) {
        this.reservationId = reservationId;
        this.type = type;
        this.ranks = ranks;
    }
}

class RankedCategory {
    constructor(categoryId, rank) {
        this.categoryId = categoryId;
        this.rank = rank;
    }
}