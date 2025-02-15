const propertyTypes = require('./propertyTypes');

class Publication {
    constructor(type = propertyTypes.HOUSE, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.type = type;
        this.country = country;
        this.city = city;
        this.address = address;
        this.services = services;
        this.capacity = capacity;
        this.price = price;
        this.checkIn = checkIn;
        this.checkOut = checkOut;
    }
}

module.exports = Publication;