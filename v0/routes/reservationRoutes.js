const router = require('express').Router();
const { getReservations, createReservation, updateReservation, getReservationsReceived } = require('../../controllers/reservationsController');


router.get('/', getReservations);
router.get('/received', getReservationsReceived);
router.post('/', createReservation);
router.put('/:id', updateReservation);

module.exports = router;