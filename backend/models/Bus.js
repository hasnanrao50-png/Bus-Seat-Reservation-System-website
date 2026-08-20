const mongoose = require('mongoose');

const busSchema = new mongoose.Schema(
  {
    busName: {
      type: String,
      required: [true, 'Please add a bus name'],
    },
    busNumber: {
      type: String,
      required: [true, 'Please add a bus number'],
      unique: true,
    },
    from: {
      type: String,
      required: [true, 'Please add departure city'],
    },
    to: {
      type: String,
      required: [true, 'Please add destination city'],
    },
    departureTime: {
      type: String,
      required: [true, 'Please add departure time'],
    },
    arrivalTime: {
      type: String,
      required: [true, 'Please add arrival time'],
    },
    travelDate: {
      type: String,
      required: [true, 'Please add travel date (YYYY-MM-DD)'],
    },
    price: {
      type: Number,
      required: [true, 'Please add ticket price'],
    },
    totalSeats: {
      type: Number,
      default: 38,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Bus', busSchema);
