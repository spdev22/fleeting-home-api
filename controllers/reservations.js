const reservationsService = require('../services/reservationsService');
const ReservationResponse = require('../contracts/reservation/ReservationResponse');

class ReservationsController {

    async getReservations(req, res) {
        try {
            var { future } = req.query;
            var reservations = await reservationsService.getReservations(future)
        }
        catch (err) {
            return res.status(403).json({ message: err.message });
        }

        var result = reservations.map(({ propertyId, reservations }) => reservations.map(reservation => new ReservationResponse(reservation.id, propertyId, reservation.client.id, reservation.fromDate, reservation.toDate, reservation.state)));
        return res.status(200).json({ message: 'Lista de reservas', result });
    }

    async createReservation(req, res) {
        var { clientId, propertyId, fromDate, toDate } = req.body;
        clientId = Number(clientId);
        propertyId = Number(propertyId);
        try {
            var reservation = await reservationsService.createReservation(clientId, propertyId, fromDate, toDate);
        } catch (err) {
            return res.status(403).json({ message: err.message });
        }
        return res.status(201).json({ message: 'Reserva creada', state: reservation.state, id: reservation.id });
    }

    async updateReservation(req, res) {
        var { id } = req.params;
        var { action } = req.body;
        id = Number(id);

        try {
            var reservation = await reservationsService.updateReservation(id, action);
        } catch (err) {
            return res.status(403).json({ message: err.message });
        }
        return res.status(200).json({ message: 'Reserva actualizada', state: reservation.state, id: reservation.id });
    }
}

module.exports = new ReservationsController();