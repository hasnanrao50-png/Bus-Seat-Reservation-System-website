const User = require('../models/User');
const Bus = require('../models/Bus');
const Booking = require('../models/Booking');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalBuses = await Bus.countDocuments();
        const totalBookings = await Booking.countDocuments();
        
        const bookings = await Booking.find({ status: 'Confirmed' });
        const totalRevenue = bookings.reduce((acc, curr) => acc + curr.price, 0);

        // Calculate total available and reserved seats based on active buses today/future? 
        // For simplicity, we just count all Confirmed bookings as reserved, and (totalBuses * 38) - reserved as available.
        const reservedSeats = bookings.length;
        const availableSeats = (totalBuses * 38) - reservedSeats;

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalBuses,
                totalBookings,
                totalRevenue,
                reservedSeats,
                availableSeats
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ================= USERS =================

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({ success: false, error: 'User not found' });

        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ================= BUSES =================

// @desc    Add new bus
// @route   POST /api/admin/buses
// @access  Private/Admin
exports.addBus = async (req, res) => {
    try {
        const bus = await Bus.create(req.body);
        res.status(201).json({ success: true, data: bus });
    } catch (error) {
        if(error.code === 11000) {
            return res.status(400).json({ success: false, error: 'Bus number already exists' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update bus
// @route   PUT /api/admin/buses/:id
// @access  Private/Admin
exports.updateBus = async (req, res) => {
    try {
        const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if(!bus) return res.status(404).json({ success: false, error: 'Bus not found' });
        
        res.status(200).json({ success: true, data: bus });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Delete bus
// @route   DELETE /api/admin/buses/:id
// @access  Private/Admin
exports.deleteBus = async (req, res) => {
    try {
        const bus = await Bus.findById(req.params.id);
        if(!bus) return res.status(404).json({ success: false, error: 'Bus not found' });

        await Bus.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ================= BOOKINGS =================

// @desc    Get all bookings
// @route   GET /api/admin/bookings
// @access  Private/Admin
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('busId').populate('userId', 'name email').sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/admin/bookings/:id
// @access  Private/Admin
exports.updateBooking = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
        
        if(!booking) return res.status(404).json({ success: false, error: 'Booking not found' });

        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
