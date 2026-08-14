const dbStore = require('../config/db');

// @desc Get all temples with search & filters
// @route GET /api/temples
exports.getTemples = (req, res) => {
  try {
    const { state, city, deity, circuit, q, status } = req.query;
    const temples = dbStore.getTemples({ state, city, deity, circuit, q, status });
    
    // Extract unique filter options for UI filter dropdowns
    const allTemples = dbStore.getTemples({ includeAll: true });
    const states = [...new Set(allTemples.map(t => t.state))].sort();
    const cities = [...new Set(allTemples.map(t => t.city))].sort();
    
    res.json({
      success: true,
      count: temples.length,
      filterOptions: { states, cities },
      data: temples
    });
  } catch (error) {
    console.error('Error fetching temples:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching temples' });
  }
};

// @desc Get single temple by slug or ID
// @route GET /api/temples/:slug
exports.getTempleBySlug = (req, res) => {
  try {
    const temple = dbStore.getTempleBySlug(req.params.slug);
    if (!temple) {
      return res.status(404).json({ success: false, message: 'Temple not found' });
    }
    res.json({ success: true, data: temple });
  } catch (error) {
    console.error('Error fetching temple by slug:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching temple' });
  }
};

// @desc Submit new temple (Public / Admin submission)
// @route POST /api/temples
exports.createTemple = (req, res) => {
  try {
    const { name, state, city, deity_id, deity_name, history_background } = req.body;
    
    if (!name || !state || !city) {
      return res.status(400).json({ success: false, message: 'Name, State, and City are required fields.' });
    }

    const newTemple = dbStore.createTemple({
      ...req.body,
      status: req.user ? (req.body.status || 'PUBLISHED') : 'PENDING_APPROVAL'
    });

    res.status(201).json({
      success: true,
      message: req.user ? 'Temple published successfully!' : 'Temple submission received for Admin verification!',
      data: newTemple
    });
  } catch (error) {
    console.error('Error creating temple:', error);
    res.status(500).json({ success: false, message: 'Server Error creating temple' });
  }
};
