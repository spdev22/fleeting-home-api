const DB = require('./db.alquileres.json');
const { save } = require('./utils')
const Property = require('../models/Property');

const getPropertyById = id => {
    return DB.properties.find(property => property.id === id);
}

const getAllProperties = () => {
    return DB.properties.map(property => new Property(property.id, property.owner, property.type, property.country, property.city, property.address, property.services, property.capacity, property.price, property.checkIn, property.checkOut));
}

const createProperty = property => {
    DB.properties.push(property);
    save(DB);
}

module.exports = { getPropertyById, createProperty, getAllProperties };