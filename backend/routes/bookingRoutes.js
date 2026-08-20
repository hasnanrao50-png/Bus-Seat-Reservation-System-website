const express = require('express');
const { createBooking, getMyBookings, getBooking, cancelBooking, getBookedSeats } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/:id', protect, getBooking);
router.put('/:id/cancel', protect, cancelBooking);
router.get('/bus/:busId/date/:date', getBookedSeats); // Public route to check availability

module.exports = router;
