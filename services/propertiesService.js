const { properties } = require('../db/alquileres');
const usersService = require('./usersService');
const Property = require('../models/property');

class PropertiesService {
    async getAllProperties() {
        /* return new Promise((resolve) => {
            console.log(`El método comenzó y tardará 30 segundos...`);

            setTimeout(() => {
                console.log("El método ha terminado.");
                resolve(Properties); // Resolver la promesa con un valor
            }, 1 * 1000); */

        return properties
    };

    async filterProperties(filters) {
        if (!filters.city || !filters.checkIn || !filters.checkOut) throw new Error('Las propiedades checkIn, checkOut y city son obligatorias');

        var filteredProperties = properties.filter(
            property => {
                var cityCondition = property.city === filters.city;
                var checkInCondition = property.checkIn === filters.checkIn;
                var checkOutCondition = property.checkOut === filters.checkOut;
                var conditions = [cityCondition, checkInCondition, checkOutCondition];

                if (filters.capacity) {
                    filters.capacity = Number(filters.capacity);
                    var capacityCondition = property.capacity === filters.capacity;
                    conditions.push(capacityCondition);
                }

                if (filters.priceMin) {
                    var minPriceCondition = property.price >= filters.priceMin;
                    conditions.push(minPriceCondition);
                }
                if (filters.priceMax) {
                    var maxPriceCondition = property.price <= filters.priceMax;
                    conditions.push(maxPriceCondition);
                }
                console.log(conditions)
                var fulfills = conditions.reduce((chain, condition) => {
                    return chain && condition;
                }, true)
                console.log(fulfills)
                return fulfills;
            });

        return filteredProperties;
    }

    async getPropertyById(id) {
        return properties.find(property => property.id === id);
    }

    async createProperty(ownerId, anObject) {
        var { type, country, city, address, services, capacity, price, checkIn, checkOut } = anObject;
        var owner = await usersService.getUserById(ownerId);

        var property = new Property(owner, type, country, city, address, services, capacity, price, checkIn, checkOut);
        properties.push(property);

        return property;
    }
}

module.exports = new PropertiesService();