var propertiesController = require('../controllers/properties');
var { validateCreateProperty } = require('../validators/properties');
var express = require('express');
var router = express.Router();

console.log(propertiesController);

router.get('/', propertiesController.getProperties);
router.get('/:id', propertiesController.getPropertyById);
router.post('/', validateCreateProperty, propertiesController.createProperty);

module.exports = router;
