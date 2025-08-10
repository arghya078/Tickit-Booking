const express = require('express');
const router = express.Router();
const { bookTickets, cancelBooking, getUserBookings } = require('../controllers/bookingController');

// Book tickets
router.post('/', bookTickets);

// Cancel booking
router.delete('/:id', cancelBooking);

// User booking history
router.get('/my', getUserBookings);

module.exports = router;
