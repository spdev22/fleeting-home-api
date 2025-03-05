const DB = require('./db.alquileres.json');
const { save } = require('./utils');

const getUserById = id => {
    return DB.users.find(user => user.id === id);
}

const createUser = user => {
    const isAlreadyAdded = DB.users.find(user => user.email === user.email);
    if (isAlreadyAdded) {
        return;
    }
    DB.users.push(user);
    save(DB);

    return user;
};


/*
const Property = require('../models/Property');
const User = require('../models/User');
const Reservation = require('../models/Reservation')
const dayjs = require('dayjs');

const property1 = new Property(user2, 'HOUSE', 'ES', 'Madrid', 'Calle de la Virgen de la Peña, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date())
const property2 = new Property(user2, 'BARBECUE', 'AR', 'Buenos Aires', 'SIEMPRE, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date())

const oldReservation = new Reservation(user1, dayjs('2019-01-01'), dayjs('2019-01-07'));
oldReservation.accept();
property1.addReservation(oldReservation);

module.exports = db */

module.exports = { getUserById, createUser };