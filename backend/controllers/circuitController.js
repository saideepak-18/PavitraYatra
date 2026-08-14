const dbStore = require('../config/db');

// @desc Get all pilgrimage circuits & deities
// @route GET /api/circuits
exports.getCircuits = (req, res) => {
  try {
    const circuits = dbStore.getCircuits();
    const deities = dbStore.getDeities();
    res.json({
      success: true,
      count: circuits.length,
      data: circuits,
      deities: deities
    });
  } catch (error) {
    console.error('Error fetching circuits:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching circuits' });
  }
};

// @desc Get single circuit with full temple details
// @route GET /api/circuits/:slug
exports.getCircuitBySlug = (req, res) => {
  try {
    const circuit = dbStore.getCircuitBySlug(req.params.slug);
    if (!circuit) {
      return res.status(404).json({ success: false, message: 'Pilgrimage Circuit not found' });
    }
    res.json({ success: true, data: circuit });
  } catch (error) {
    console.error('Error fetching circuit:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching circuit' });
  }
};

// @desc Get stats for KPI dashboard
// @route GET /api/stats
exports.getStats = (req, res) => {
  try {
    const stats = dbStore.getStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
