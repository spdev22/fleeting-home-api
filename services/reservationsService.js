const dayjs = require('dayjs');
const db = require('../db/alquileres');
const Reservation = require('../models/reservation');

class ReservationsService {

    async getReservations(future) {
        var result;
        if (future !== undefined) {
            result = db.properties.map(property => {
                const futureReservations = property.reservations.filter(reservations => reservations.fromDate.isAfter(dayjs()) && reservations.state === 'ACCEPTED');

                return { propertyId: property.id, reservations: futureReservations }
            });
        }
        else {
            result = db.properties.map(property => ({ propertyId: property.id, reservations: property.reservations }))
        }
        return result.filter(r => r.reservations.length > 0);
    }

    async createReservation(clientId, propertyId, fromDate, toDate) {

        const property = db.properties.find(property => property.id === propertyId);
        if (!property) throw new Error('La propiedad no existe');

        if (property.isRentedBetween(dayjs(fromDate), dayjs(toDate))) throw new Error('La propiedad ya está reservada entre esas fechas');

        const user = db.users.find(user => user.id === clientId);

        if (!user) throw new Error('El usuario no existe');

        const reservation = new Reservation(user, dayjs(fromDate), dayjs(toDate));
        property.addReservation(reservation);

        return { propertyId, reservation };
    }

    async updateReservation(reservationId, actionType) {

        var reservations = db.properties.map(property => property.reservations).flat();
        var reservationSearched = reservations.find(reservation => reservation.id == reservationId);
        console.log(reservationSearched)
        if (!reservationSearched) throw new Error('La reserva no existe');
        if (actionType === 'ACCEPT') {
            reservationSearched.accept();
        } else if (actionType === 'REJECT') {
            reservationSearched.reject();
        } else {
            throw new Error('Accion invalida');
        }
        return reservationSearched;
    }
}
module.exports = new ReservationsService(db.reservations);