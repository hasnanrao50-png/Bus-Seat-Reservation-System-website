const Bus = require('../models/Bus');

// @desc    Get all buses (Search)
// @route   GET /api/buses
// @access  Public
exports.getBuses = async (req, res) => {
  try {
    const { from, to, travelDate } = req.query;

    const query = {};

    if (from) {
      query.from = { $regex: new RegExp(from, 'i') };
    }
    if (to) {
      query.to = { $regex: new RegExp(to, 'i') };
    }
    if (travelDate) {
      query.travelDate = travelDate;
    }

    const buses = await Bus.find(query).sort({ departureTime: 1 });

    res.status(200).json({
      success: true,
      count: buses.length,
      data: buses,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single bus
// @route   GET /api/buses/:id
// @access  Public
exports.getBus = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({ success: false, error: 'Bus not found' });
    }

    res.status(200).json({
      success: true,
      data: bus,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
