const { HOUSE } = require('../models/PropertyTypes');

class Property {


    constructor(id, owner, type = HOUSE, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.id = id;
        this.owner = owner;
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

module.exports = Property;