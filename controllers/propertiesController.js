const PropertyResponse = require('../contracts/property/PropertyResponse');
const propertiesService = require('../services/propertiesService');

const createProperty = async (req, res) => {
    var propertyCreated = await propertiesService.createProperty({ ...req.body, ownerId: req.userId });
    if (!propertyCreated) return res.status(403).json({ status: 403, message: 'No se ha podido crear la propiedad' });

    const response = new PropertyResponse(propertyCreated.id, propertyCreated.owner.id, propertyCreated.type, propertyCreated.country, propertyCreated.city, propertyCreated.address, propertyCreated.services, propertyCreated.capacity, propertyCreated.price, propertyCreated.checkIn, propertyCreated.checkOut);

    return res.status(201).json({ property: response });
}

const getProperties = async (req, res) => {
    const isSearching = req.query && Object.keys(req.query).length > 0;
    const propertiesFinded = isSearching ? await propertiesService.filterProperties(req.query) : await propertiesService.getAllProperties();
    if (!propertiesFinded) res.send(401).json({ status: 500, message: 'Something went wrong' });

    // map to property responses
    const response = propertiesFinded.map(property => new PropertyResponse(property.id, property.owner.id, property.type, property.country, property.city, property.address, property.services, property.capacity, property.price, property.checkIn, property.checkOut));

    return res.status(200).json({ status: 200, properties: response });
}

const getPropertyById = async (req, res) => {

    var propertyId = req.params.id;
    var propertyFinded = await propertiesService.getPropertyById(propertyId);
    if (!propertyFinded) { return res.status(404).json({ message: 'No se ha encontrado la propiedad' }); }
    var response = new PropertyResponse(
        propertyFinded.id,
        propertyFinded.owner.id,
        propertyFinded.type,
        propertyFinded.country,
        propertyFinded.city,
        propertyFinded.address,
        propertyFinded.services,
        propertyFinded.capacity,
        propertyFinded.price,
        propertyFinded.checkIn,
        propertyFinded.checkOut);
    return res.status(200).json({ property: response });
}




module.exports = {
    getProperties,
    getPropertyById,
    createProperty
}