var express = require('express');
var router = express.Router();
var publications = require('../db/alquileres');
var propertyTypes = require('../models/propertyTypes');
/* GET home page. */
router.get('/', function (req, res, next) {
    publications[0].type = propertyTypes.ROOM
    res.status(200).json(publications);
});

module.exports = router;
