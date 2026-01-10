class PropertyDTO {
    constructor(propertyId, ownerId, type, country, city, address, services, capacity, price, checkIn, checkOut) {
        this.property_id = propertyId;
        this.owner_id = ownerId;
        this.type = type;
        this.country = country;
        this.city = city;
        this.address = address;
        this.services = services;
        this.capacity = capacity;
        this.price = price;
        this.check_in = checkIn;
        this.check_out = checkOut;
    }
}

module.exports = PropertyDTO;