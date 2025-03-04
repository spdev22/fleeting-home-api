class ReservationResponse {
    constructor(reservationId, propertyReservedId, clientId, fromDate, toDate, state) {
        this.reservationId = reservationId;
        this.propertyReservedId = propertyReservedId;
        this.clientId = clientId;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.state = state;
    }
}

module.exports = ReservationResponse; 