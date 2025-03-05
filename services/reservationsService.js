const dayjs = require('dayjs');
const { v4: uuid } = require('uuid');
const UserModel = require('../db/UserModel');
const PropertyModel = require('../db/PropertyModel');
const ReservationModel = require('../db/ReservationModel');
const userId = "7cf47202-3191-478e-b66b-e862ea374649"

const getReservations = (future) => {
    var result;
    if (future !== undefined) {
        ReservationModel.getAllReservations()
        //todo: debo implementar el jwt
        result = ReservationModel.getReservationsForUserId(userId).filter(reservations => reservations.fromDate > dayjs() && reservations.state === 'ACCEPTED');
    }
    else {
        result = ReservationModel.getReservationsForUserId(userId);
    }
    return result;
}

const createReservation = (propertyId, fromDate, toDate) => {

    const propertyToReserve = PropertyModel.getPropertyById(propertyId);
    if (!propertyToReserve) throw new Error('La propiedad no existe');

    if (isPropertyReservedBetween(propertyToReserve, dayjs(fromDate), dayjs(toDate))) throw new Error('La propiedad ya está reservada entre esas fechas');

    // todo: implementar el jwt
    const user = UserModel.getUserById(userId);

    if (!user) throw new Error('El usuario no existe');
    const reservation = {
        id: uuid(),
        property: propertyToReserve,
        client: user,
        fromDate: dayjs(fromDate).format('YYYY-MM-DD'),
        toDate: dayjs(toDate).format('YYYY-MM-DD'),
        createdAt: dayjs().format('YYYY-MM-DD'),
        updatedAt: dayjs().format('YYYY-MM-DD'),
        state: 'PENDING'
    };
    ReservationModel.createReservation(reservation);
    return reservation;
}

const isPropertyReservedBetween = (property, fromDate, toDate) => {
    console.log(property)
    return ReservationModel.getReservationsForPropertyId(property.id).some(reservation => fromDate < reservation.toDate && toDate > reservation.fromDate);
}

const updateReservation = (reservationId, actionType) => {

    var reservationToUpdate = ReservationModel.getReservationForId(reservationId);

    if (!reservationToUpdate) throw new Error('La reserva no existe');
    console.log(reservationToUpdate)
    if (actionType === 'ACCEPT') {
        reservationToUpdate.accept();
    } else if (actionType === 'REJECT') {
        reservationToUpdate.reject();
    } else {
        throw new Error('Accion invalida');
    }
    ReservationModel.updateReservation(reservationToUpdate);
    return reservationToUpdate;
}

module.exports = { getReservations, createReservation, updateReservation };