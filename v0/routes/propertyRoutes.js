var router = require('express').Router();

var { getProperties, getPropertyById, createProperty } = require('../../controllers/propertiesController');

const { verifyToken } = require('../../middlewares/auth/authentication');

// Property routes

// endpoint for publish a property
router.post('/', verifyToken, createProperty);

// handler for get properties
router.get('/', getProperties);

// handler for get an property by id
router.get('/:id', getPropertyById);

module.exports = router;
