const express = require('express');
const router = express.Router();
const templeController = require('../controllers/templeController');
const { optionalAuth } = require('../middleware/auth');

router.get('/', templeController.getTemples);
router.get('/:slug', templeController.getTempleBySlug);
router.post('/', optionalAuth, templeController.createTemple);

module.exports = router;
