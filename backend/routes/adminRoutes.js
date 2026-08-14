const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/auth');

router.post('/login', adminController.login);
router.put('/temples/:id', requireAdmin, adminController.updateTemple);
router.delete('/temples/:id', requireAdmin, adminController.deleteTemple);
router.post('/reset-seeds', requireAdmin, adminController.resetSeeds);

module.exports = router;
