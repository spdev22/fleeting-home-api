const usersService = require('./usersService');
const reservationService = require('./reservationsService');
const { v4: uuid } = require('uuid');
const dayjs = require('dayjs');
const PropertyModel = require('../db/PropertyModel');

class PropertiesService {
    async getAllProperties() {
        return PropertyModel.getAllProperties();
    };

    async filterProperties(filters) {
        // filter properties by the filters provided
        const properties = PropertyModel.getAllProperties()


        return properties.filter(
            property => {
                var cityCondition = property.city === filters.city;
                var availableBetweenDates = !reservationService.isPropertyReservedBetween(property, dayjs(filters.fromDate), dayjs(filters.toDate));
                // mandatory conditions
                var conditions = [cityCondition, availableBetweenDates];

                // check filters required for the property and add them to the conditions array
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

                // the conditions are linked by means of a logical conjunction
                var fulfills = conditions.reduce((chain, condition) => {
                    return chain && condition;
                }, true)
                return fulfills;
            });;
    }

    async getPropertyById(id) {
        return PropertyModel.getPropertyById(id);
    }

    async createProperty(anObject) {
        var { ownerId, type, country, city, address, services, capacity, price, checkIn, checkOut } = anObject;
        var owner = await usersService.getUserById(ownerId);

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