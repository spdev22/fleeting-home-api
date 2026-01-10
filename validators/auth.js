const { check } = require('express-validator');
const { validationResult } = require('express-validator');

const validateRegisterUser = [
    check('email').trim().isEmail().normalizeEmail({ all_lowercase: true }),
    check('name').trim().escape(),
    check('password').trim().escape(),
    check('phoneNumber').trim().isMobilePhone().isLength({ min: 6, max: 15 }),
    (req, res, next) => {
        try {
            console.log(req, res)
            validationResult(req).throw();
            return next();
        } catch (err) {
            return res.status(403).json({ errors: err.array() });
        }
    }
];

module.exports = { validateRegisterUser };