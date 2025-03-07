var router = require('express').Router();

var { getProperties, getPropertyById, createProperty } = require('../../controllers/propertiesController');
const { verifyIsValidToken, verifyUserIsRegistered } = require('../../middlewares/auth/authentication');


// handler for register user
router.post('/', verifyIsValidToken, verifyUserIsRegistered, createProperty);

// handler for get properties
router.get('/', getProperties);

// handler for get an property by id
router.get('/:id', getPropertyById);

module.exports = router;
