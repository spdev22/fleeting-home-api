const PropertyResponse = require('../contracts/property/PropertyResponse');
const propertiesService = require('../services/propertiesService');

const getProperties = async (req, res) => {
    const isSearching = req.query && Object.keys(req.query).length > 0;
    var result;
    try {
        result = isSearching ? await propertiesService.filterProperties(req.query) : await propertiesService.getAllProperties();
        result = result.map(property => new PropertyResponse(property.id, property.owner.id, property.type, property.country, property.city, property.address, property.services, property.capacity, property.price, property.checkIn, property.checkOut));
    } catch (err) {
        return res.status(403).json({ message: err.message });
    }
    return res.status(200).json(result);
}

const getPropertyById = async (req, res) => {

    var idSearched = req.params.id;
    var property = await propertiesService.getPropertyById(idSearched);
    if (!property) { return res.status(404).json({ message: 'No se ha encontrado la propiedad' }); }
    var result = new PropertyResponse(property.id, property.owner.id, property.type, property.country, property.city, property.address, property.services, property.capacity, property.price, property.checkIn, property.checkOut);
    return res.status(200).json(result);
}

const createProperty = async (req, res) => {
    var { type, country, city, address, services, capacity, price, checkIn, checkOut } = req.body;
    var newProperty = await propertiesService.createProperty({ type, country, city, address, services, capacity, price, checkIn, checkOut });

    var response = new PropertyResponse(newProperty.id, newProperty.owner.id, newProperty.type, newProperty.country, newProperty.city, newProperty.address, newProperty.services, newProperty.capacity, newProperty.price, newProperty.checkIn, newProperty.checkOut);

    return res.status(201).json(response);
}


module.exports = {
    getProperties,
    getPropertyById,
    createProperty
}