var publicationsController = require('../controllers/publications');
var { validateCreatePublication } = require('../validators/publications');
var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/', publicationsController.getAllPublications);
router.get('/:id', publicationsController.getPublicationById);
router.post('/', validateCreatePublication, publicationsController.createPublication);
module.exports = router;
