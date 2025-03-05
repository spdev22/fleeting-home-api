const router = require('express').Router();
const usersController = require('../../controllers/usersController');


router.get('/:id', usersController.getUserById);
router.post('/', usersController.createUser);

module.exports = router;