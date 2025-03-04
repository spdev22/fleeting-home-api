const dayjs = require('dayjs');

class Reservation {

    static id = 0;

    constructor(client, fromDate, toDate) {
        this.id = Reservation.id++;
        this.state = 'PENDING';
        this.createdAt = dayjs();
        this.updatedAt = null;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.client = client;
    }

    accept() {
        this.state = 'ACCEPTED';
        this.updatedAt = new Date()
    }

    reject() {
        this.state = 'REJECTED';
        this.updatedAt = new Date()
    }
}

module.exports = Reservation;