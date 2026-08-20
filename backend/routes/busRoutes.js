const express = require('express');
const { getBuses, getBus } = require('../controllers/busController');

const router = express.Router();

router.route('/').get(getBuses);
router.route('/:id').get(getBus);

module.exports = router;
