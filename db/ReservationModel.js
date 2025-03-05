const DB = require('./db.alquileres.json');
const { save } = require('./utils');


const getAllReservations = () => DB.reservations;

const getReservationsForUserId = id => DB.reservations.filter(reservation => reservation.client.id === id);

const getReservationsForPropertyId = propertyId => DB.reservations.filter(reservation => reservation.property.id === propertyId);

const getReservationForId = id => DB.reservations.find(reservation => reservation.id === id);

const createReservation = reservation => {
    DB.reservations.push(reservation);
    save(DB);
    return reservation;
};

const updateReservation = reservationUpdated => {
    const reservationIndex = DB.reservations.findIndex(reservation => reservation.id === reservationUpdated.id);
    DB.reservations[reservationIndex] = reservation;
    save(DB);
    return reservation;
};



module.exports = { getAllReservations, getReservationForId, getReservationsForUserId, getReservationsForPropertyId, createReservation, updateReservation };