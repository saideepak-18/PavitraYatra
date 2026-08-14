const express = require('express');
const router = express.Router();
const circuitController = require('../controllers/circuitController');

router.get('/', circuitController.getCircuits);
router.get('/stats', circuitController.getStats);
router.get('/:slug', circuitController.getCircuitBySlug);

module.exports = router;
