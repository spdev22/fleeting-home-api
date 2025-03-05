const reservationsService = require('../services/reservationsService');
const ReservationResponse = require('../contracts/reservation/ReservationResponse');


const getReservations = async (req, res) => {
    try {
        var { future } = req.query;
        var reservations = await reservationsService.getReservations(future)
    }
    catch (err) {
        return res.status(403).json({ message: err.message });
    }
    console.log(reservations)
    var result = reservations.map(reservation => new ReservationResponse(reservation.id, reservation.property.id, reservation.client.id, reservation.fromDate, reservation.toDate, reservation.state))
    return res.status(200).json({ message: 'Todas las reservas del usuario', result });
}

const createReservation = async (req, res) => {
    var { propertyId, fromDate, toDate } = req.body;
    try {
        var reservation = await reservationsService.createReservation(propertyId, fromDate, toDate);

    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
    return res.status(201).json({ message: 'Reserva creada', state: reservation.state, id: reservation.id });
}

const updateReservation = async (req, res) => {
    var { id } = req.params;
    var { action } = req.body;
    try {
        var reservation = await reservationsService.updateReservation(id, action);
    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
    return res.status(200).json({ message: 'Reserva actualizada', state: reservation.state, id: reservation.id });
}


module.exports = { updateReservation, createReservation, getReservations };