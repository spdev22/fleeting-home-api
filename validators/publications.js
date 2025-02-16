const { check } = require('express-validator');
const { validationResult } = require('express-validator');

const isValidCheckOutDate = (value, { req }) => {
    const checkIn = new Date(req.body.checkIn);
    const checkOut = new Date(value);

    if (checkOut <= checkIn) {
        throw new Error('La fecha de checkOut debe ser posterior a la fecha de checkIn');
    }

    return true;
}

const validateCreatePublication = [
    check('type').isIn(['HOUSE', 'DEPARTMENT', 'ROOM', 'BARBECUE']),
    check('country').exists().not().isEmpty().isString(),
    check('city').exists().not().isEmpty().isString(),
    check('address').exists().not().isEmpty().isString(),
    check('services').exists().isArray(),
    check('capacity').exists().not().isEmpty().isInt(),
    check('price').exists().not().isEmpty().isFloat({ gt: 0 }).withMessage('El precio debe ser mayor a cero'),
    check('checkIn').isISO8601(),
    check('checkOut').isISO8601().custom(isValidCheckOutDate),
    (req, res, next) => {
        try {
            validationResult(req).throw();
            return next();
        } catch (err) {
            return res.status(403).json({ errors: err.array() });
        }
    }
];

module.exports = { validateCreatePublication };