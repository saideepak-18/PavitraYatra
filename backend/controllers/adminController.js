const jwt = require('jsonwebtoken');
const dbStore = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'india-pilgrim-secret-key-2026';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'pilgrim2026';

// @desc Admin Login
// @route POST /api/admin/login
exports.login = (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign(
      { username: ADMIN_USER, role: 'ADMIN' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      message: 'Admin login successful',
      token,
      user: { username: ADMIN_USER, role: 'ADMIN' }
    });
  }

  return res.status(401).json({ success: false, message: 'Invalid Admin credentials' });
};

// @desc Update temple (Admin only - status, details)
// @route PUT /api/admin/temples/:id
exports.updateTemple = (req, res) => {
  try {
    const updated = dbStore.updateTemple(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.json({ success: true, message: 'Temple updated successfully', data: updated });
  } catch (error) {
    console.error('Error updating temple:', error);
    res.status(500).json({ success: false, message: 'Server Error updating temple' });
  }
};

// @desc Delete temple (Admin only)
// @route DELETE /api/admin/temples/:id
exports.deleteTemple = (req, res) => {
  try {
    const success = dbStore.deleteTemple(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.json({ success: true, message: 'Temple removed successfully' });
  } catch (error) {
    console.error('Error deleting temple:', error);
    res.status(500).json({ success: false, message: 'Server Error deleting temple' });
  }
};

// @desc Reset Database to initial seeds (Admin trigger)
// @route POST /api/admin/reset-seeds
exports.resetSeeds = (req, res) => {
  try {
    const fs = require('fs');
    const path = require('path');
    const SEED_FILE = path.join(__dirname, '..', 'data', 'seedTemples.json');
    if (fs.existsSync(SEED_FILE)) {
      const seedRaw = fs.readFileSync(SEED_FILE, 'utf8');
      const seedData = JSON.parse(seedRaw);
      
      const dbFile = path.join(__dirname, '..', 'data', 'temples.db.json');
      fs.writeFileSync(dbFile, JSON.stringify(seedData, null, 2), 'utf8');
      dbStore.initDB();
      return res.json({ success: true, message: 'Database reset to original seeds.' });
    }
    res.status(400).json({ success: false, message: 'Seed file not found.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error resetting seeds' });
  }
};
