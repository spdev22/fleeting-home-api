const Property = require('../models/property');
const User = require('../models/user');
const Reservation = require('../models/reservation')
const dayjs = require('dayjs');

const user1 = new User('Eduardo', 'eduardo@gmail.com', '123456789', true);
const user2 = new User('Juan', 'juan@gmail.com', '123456789');

const property1 = new Property(user2, 'HOUSE', 'ES', 'Madrid', 'Calle de la Virgen de la Peña, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date())
const property2 = new Property(user2, 'BARBECUE', 'AR', 'Buenos Aires', 'SIEMPRE, 1', 'Internet, TV, Internet, TV, Internet, TV', 3, 1000, new Date(), new Date())

const oldReservation = new Reservation(user1, dayjs('2019-01-01'), dayjs('2019-01-07'));
oldReservation.accept();
property1.addReservation(oldReservation);


const db = {
    properties: [
        property1, property2
    ],
    users: [
        user1, user2
    ],


}


module.exports = db