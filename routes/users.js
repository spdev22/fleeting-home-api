const router = require('express').Router();
const usersController = require('../controllers/users');


router.get('/:id', usersController.getUserById);

module.exports = router;