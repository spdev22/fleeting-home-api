const propertyTypes = require('./propertyTypes');

class Publication {
    static id = 0;

    constructor(type = propertyTypes.HOUSE, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.type = type;
        this.id = Publication.id++;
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