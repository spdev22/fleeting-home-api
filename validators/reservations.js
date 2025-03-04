const { check } = require('express-validator');
const { validationResult } = require('express-validator');

const checkIsNotReservedAtThisTime = (req, res, next) => {
    return next()
}

module.exports = { checkIsNotReservedAtThisTime }