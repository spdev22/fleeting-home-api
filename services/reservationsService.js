const dayjs = require('dayjs');
const { v4: uuid } = require('uuid');
const UserModel = require('../db/UserModel');
const PropertyModel = require('../db/PropertyModel');
const ReservationModel = require('../db/ReservationModel');
const Reservation = require('../models/Reservation');

const getReservation = reservationId => {
    return ReservationModel.getReservationForId(reservationId);
}

const getReservations = (userId, future) => {
    var result;
    if (future !== undefined) {
        result = ReservationModel.getReservationsForUserId(userId).filter(reservations => reservations.fromDate > dayjs() && reservations.state === 'ACCEPTED');
    }
    else {
        result = ReservationModel.getReservationsForUserId(userId);
    }
    return result;
}

const getReservationsReceivedForUser = userId => {
    return ReservationModel.getReservationsReceivedForUser(userId);
}

const createReservation = (clientId, propertyId, fromDate, toDate) => {

    const propertyToReserve = PropertyModel.getPropertyById(propertyId);
    if (!propertyToReserve) throw new Error('La propiedad no existe');

    if (isPropertyReservedBetween(propertyToReserve, dayjs(fromDate), dayjs(toDate))) throw new Error('La propiedad ya está reservada entre esas fechas');

    const user = UserModel.getUserById(clientId);

    if (!user) throw new Error('El usuario no existe');

    const reservation = new Reservation(uuid(), propertyToReserve, user, dayjs(fromDate), dayjs(toDate));

    ReservationModel.createReservation(reservation);
    return reservation;
}

const isPropertyReservedBetween = (property, fromDate, toDate) => {
    return ReservationModel.getReservationsForPropertyId(property.id).some(reservation => fromDate < reservation.toDate && toDate > reservation.fromDate);
}

const isOwner = (reservation, userId) => reservation.property.owner.id === userId;
const isClient = (reservation, userId) => reservation.client.id === userId;


const updateReservation = (userId, reservationId, actionType) => {
    const reservation = ReservationModel.getReservationForId(reservationId);

    if (!reservation) throw new Error('La reserva no existe');
    console.log(reservation)
    if (actionType === 'REJECT' && (isClient(reservation, userId) || isOwner(reservation, userId))) reservation.reject();
    if (actionType === 'ACCEPT' && isOwner(reservation, userId)) reservation.accept();
    if (actionType === 'CANCEL' && isClient(reservation, userId)) reservation.cancel();

    ReservationModel.updateReservation(reservation);
    return reservation;
}

module.exports = { getReservations, getReservation, createReservation, updateReservation, isPropertyReservedBetween, getReservationsReceivedForUser };