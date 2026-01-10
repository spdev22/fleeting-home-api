const reservationService = require('./reservationsService');
const { v4: uuid } = require('uuid');
const dayjs = require('dayjs');
const User = require('../models/User');
const { Errors } = require('../models/Errors/Errors.User')
const PropertyModel = require('../db/PropertyModel');
const Property = require('../models/Property');
const UserModel = require('../db/UserModel');

class PropertiesService {

    async createProperty(createPropertyRequest) {

        // get owner
        var { ownerId, type, country, city, address, services, capacity, price, checkIn, checkOut } = createPropertyRequest;
        var owner = await UserModel.getUserById(ownerId);

        if (!(owner instanceof User)) return Errors.User.NotFound();

        // create property
        const property = new Property(uuid(), owner, type, country, city, address, services, capacity, price, checkIn, checkOut);
        PropertyModel.createProperty(property);

        return property;
    }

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
        const propertySearched = PropertyModel.getPropertyById(id);
        if (!propertySearched) return Errors.Property.NotFound();
        return propertySearched;
    }

}

module.exports = new PropertiesService();