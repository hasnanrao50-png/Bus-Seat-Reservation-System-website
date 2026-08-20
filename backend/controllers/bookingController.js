const Booking = require('../models/Booking');
const Bus = require('../models/Bus');
const crypto = require('crypto');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { busId, seatNumber, passengerName, phone, travelDate } = req.body;

    if(!busId || !seatNumber || !passengerName || !phone || !travelDate) {
        return res.status(400).json({ success: false, error: 'Please provide all booking details' });
    }

    const bus = await Bus.findById(busId);
    if (!bus) {
      return res.status(404).json({ success: false, error: 'Bus not found' });
    }

    // Check if the seat is already booked (Confirmed)
    const existingBooking = await Booking.findOne({
      busId,
      seatNumber,
      travelDate,
      status: 'Confirmed'
    });

    if (existingBooking) {
      return res.status(400).json({ success: false, error: 'Seat is already reserved. Please select another seat.' });
    }

    // Create unique booking ID
    const bookingId = 'BKG-' + crypto.randomBytes(4).toString('hex').toUpperCase();

    const booking = await Booking.create({
      userId: req.user.id,
      busId,
      seatNumber,
      passengerName,
      phone,
      travelDate,
      price: bus.price,
      bookingId
    });

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
      // MongoDB duplicate key error (if race condition occurs)
      if (error.code === 11000) {
        return res.status(400).json({ success: false, error: 'Seat is already reserved.' });
      }
      res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate('busId').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('busId');

        if (!booking) {
            return res.status(404).json({ success: false, error: 'Booking not found' });
        }

        // Ensure user owns booking or is admin
        if(booking.userId.toString() !== req.user.id && req.user.role !== 'admin'){
             return res.status(401).json({ success: false, error: 'Not authorized to view this booking' });
        }

        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res) => {
    try {
        let booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, error: 'Booking not found' });
        }

        // Ensure user owns booking
        if(booking.userId.toString() !== req.user.id && req.user.role !== 'admin'){
            return res.status(401).json({ success: false, error: 'Not authorized to cancel this booking' });
        }

        if(booking.status === 'Cancelled') {
             return res.status(400).json({ success: false, error: 'Booking is already cancelled' });
        }

        booking.status = 'Cancelled';
        await booking.save();

        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// @desc    Get all booked seats for a bus on a specific date
// @route   GET /api/bookings/bus/:busId/date/:date
// @access  Public
exports.getBookedSeats = async (req, res) => {
    try {
        const { busId, date } = req.params;
        
        const bookings = await Booking.find({ busId, travelDate: date, status: 'Confirmed' });
        const bookedSeats = bookings.map(b => b.seatNumber);

        res.status(200).json({
            success: true,
            data: bookedSeats
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}
