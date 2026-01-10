const dayjs = require('dayjs');

class Reservation {

    constructor(id, property, client, fromDate, toDate, state) {
        this.id = id;
        this.property = property;
        this.state = state || 'PENDING';
        this.createdAt = dayjs();
        this.updatedAt = null;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.client = client;
    }

    accept() {
        this.state = 'ACCEPTED';
        this.updatedAt = dayjs();
    }

    reject() {
        this.state = 'REJECTED';
        this.updatedAt = dayjs()
    }

    cancel() {
        this.state = 'CANCELLED';
        this.updatedAt = dayjs();
    }
}

module.exports = Reservation;