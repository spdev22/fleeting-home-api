const PropertyDTO = require('../contracts/property/PropertyDTO');
const propertiesService = require('../services/propertiesService');
const CreatePropertyRequest = require('../contracts/property/CreatePropertyRequest');
const { isError } = require('../models/Errors/Errors.User');
const { ErrorResponse, Ok } = require('../controllers/utils');

const createProperty = async ({ body, userId }, res) => {
    const createPropertyRequest = new CreatePropertyRequest(
        userId,
        body.type,
        body.country,
        body.city,
        body.address,
        body.services,
        body.capacity,
        body.price,
        body.checkIn,
        body.checkOut);

    const result = await propertiesService.createProperty(createPropertyRequest);
    if (isError(result)) return ErrorResponse(res, result);

    const response = new PropertyDTO(result.id, result.owner.id, result.type, result.country, result.city, result.address, result.services, result.capacity, result.price, result.checkIn, result.checkOut);

    return Ok(res, response);
}

const getProperties = async (req, res) => {
    const isSearching = req.query && Object.keys(req.query).length > 0;
    const result = isSearching ? await propertiesService.filterProperties(req.query) : await propertiesService.getAllProperties();

    // map to property responses
    const response = result.map(property => new PropertyDTO(property.id, property.owner.id, property.type, property.country, property.city, property.address, property.services, property.capacity, property.price, property.checkIn, property.checkOut));

    return Ok(res, response);
}

const getPropertyById = async (req, res) => {

    var propertyId = req.params.id;
    var result = await propertiesService.getPropertyById(propertyId);
    if (isError(result)) return ErrorResponse(res, result);
    var response = new PropertyDTO(
        result.id,
        result.owner.id,
        result.type,
        result.country,
        result.city,
        result.address,
        result.services,
        result.capacity,
        result.price,
        result.checkIn,
        result.checkOut);
    return Ok(res, response);
}




module.exports = {
    getProperties,
    getPropertyById,
    createProperty
}