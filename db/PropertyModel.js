const DB = require('./db.alquileres.json');
const { save } = require('./utils')
const getPropertyById = id => {
    return DB.properties.find(property => property.id === id);
}

const getAllProperties = () => {
    return DB.properties;
}

const createProperty = property => {
    DB.properties.push(property);
    save(DB);
}

module.exports = { getPropertyById, createProperty, getAllProperties };