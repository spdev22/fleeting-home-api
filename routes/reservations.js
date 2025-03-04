const router = require('express').Router();
const reservationsController = require('../controllers/reservations');
const { checkIsNotReservedAtThisTime } = require('../validators/reservations');


router.get('/', reservationsController.getReservations);
router.post('/', checkIsNotReservedAtThisTime, reservationsController.createReservation);
router.put('/:id', reservationsController.updateReservation);

module.exports = router;