const express = require('express');
const { 
    getDashboardStats, 
    getUsers, deleteUser,
    addBus, updateBus, deleteBus,
    getBookings, updateBooking
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

// Apply middleware to all routes in this file
router.use(protect);
router.use(admin);

router.get('/dashboard', getDashboardStats);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

router.post('/buses', addBus);
router.put('/buses/:id', updateBus);
router.delete('/buses/:id', deleteBus);

router.get('/bookings', getBookings);
router.put('/bookings/:id', updateBooking);

module.exports = router;
