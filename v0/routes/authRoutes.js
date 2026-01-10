const router = require('express').Router();
const { register, login } = require('../../controllers/authController');
const { validateRegisterUser } = require('../../validators/auth');

router.post('/register', validateRegisterUser, register);
router.post('/login', login);

module.exports = router;