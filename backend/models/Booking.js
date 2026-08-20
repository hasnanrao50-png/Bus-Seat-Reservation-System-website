const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    busId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Bus',
      required: true,
    },
    seatNumber: {
      type: Number,
      required: true,
    },
    passengerName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    bookingDate: {
      type: Date,
      default: Date.now,
    },
    travelDate: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Confirmed', 'Cancelled'],
      default: 'Confirmed',
    },
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate bookings for the same bus and seat
bookingSchema.index({ busId: 1, seatNumber: 1, status: 1 }, { unique: true, partialFilterExpression: { status: 'Confirmed' } });

module.exports = mongoose.model('Booking', bookingSchema);
