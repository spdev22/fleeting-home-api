const router = require('express').Router();
const { getReservations, createReservation, updateReservation } = require('../../controllers/reservationsController');
const { checkIsNotReservedAtThisTime } = require('../../validators/reservations');


router.get('/', getReservations);
router.post('/', createReservation);
router.put('/:id', updateReservation);

module.exports = router;