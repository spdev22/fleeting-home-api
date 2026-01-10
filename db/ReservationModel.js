const DB = require('./db.alquileres.json');
const Reservation = require('../models/Reservation');
const { save } = require('./utils');


const getAllReservations = () => DB.reservations;

const getReservationsForUserId = id => DB.reservations.filter(reservation => reservation.client.id === id);

const getReservationsForPropertyId = propertyId => DB.reservations.filter(reservation => reservation.property.id === propertyId);

const getReservationForId = id => {
    const reservation = DB.reservations.find(reservation => reservation.id === id);
    if (!reservation) return null;
    return new Reservation(reservation.id,
        reservation.property,
        reservation.client,
        reservation.fromDate,
        reservation.toDate,
        reservation.state);
};

const getReservationsReceivedForUser = userId => DB.reservations.filter(reservation => reservation.property.owner.id === userId);

const createReservation = reservation => {
    DB.reservations.push(reservation);
    save(DB);
    return reservation;
};

const updateReservation = reservationUpdated => {
    const reservationIndex = DB.reservations.findIndex(reservation => reservation.id === reservationUpdated.id);
    DB.reservations[reservationIndex] = reservationUpdated;
    save(DB);
    return reservationUpdated;
};



module.exports = { getAllReservations, getReservationForId, getReservationsForUserId, getReservationsForPropertyId, createReservation, updateReservation, getReservationsReceivedForUser };