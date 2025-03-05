var router = require('express').Router();

var propertiesController = require('../../controllers/propertiesController');
var { validateCreateProperty } = require('../../validators/properties');

router.get('/', propertiesController.getProperties);
router.get('/:id', propertiesController.getPropertyById);
router.post('/', validateCreateProperty, propertiesController.createProperty);

module.exports = router;
