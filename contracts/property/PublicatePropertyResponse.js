class PublicatePropertyResponse {
    constructor(propertyId, ownerId, type, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.propertyId = propertyId;
        this.ownerId = ownerId;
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

module.exports = PublicatePropertyResponse;