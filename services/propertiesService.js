const usersService = require('./usersService');
const { v4: uuid } = require('uuid');
const PropertyModel = require('../db/PropertyModel');
const userId = "7cf47202-3191-478e-b66b-e862ea374649"

class PropertiesService {
    async getAllProperties() {
        return PropertyModel.getAllProperties();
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
        return PropertyModel.getPropertyById(id);
    }

    async createProperty(anObject) {
        var { type, country, city, address, services, capacity, price, checkIn, checkOut } = anObject;
        var owner = await usersService.getUserById(userId);

        var property = {
            id: uuid(),
            owner: owner,
            type: type,
            country: country,
            city: city,
            address: address,
            services: services,
            capacity: capacity,
            price: price,
            checkIn: checkIn,
            checkOut: checkOut,
        };
        PropertyModel.createProperty(property);

        return property;
    }
}

module.exports = new PropertiesService();