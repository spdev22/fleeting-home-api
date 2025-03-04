const propertyTypes = require('./propertyTypes');

class Property {
    static id = 0;

    constructor(owner, type = propertyTypes.HOUSE, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.owner = owner;
        this.type = type;
        this.id = Property.id++;
        this.country = country;
        this.city = city;
        this.address = address;
        this.services = services;
        this.capacity = capacity;
        this.price = price;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
        this.reservations = [];
    }

    isRentedBetween(fromDate, toDate) {
        return this.reservations.some(reservation => fromDate < reservation.toDate && toDate > reservation.fromDate);
    }


    addReservation(reservation) {
        this.reservations.push(reservation);
    }

}

module.exports = Property;