const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const templeRoutes = require('./routes/templeRoutes');
const circuitRoutes = require('./routes/circuitRoutes');
const adminRoutes = require('./routes/adminRoutes');
const dbStore = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors());
app.use(express.json());

// Prevent API caching so updates & edits appear instantly on page refresh
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// API Routes
app.use('/api/temples', templeRoutes);
app.use('/api/circuits', circuitRoutes);
app.use('/api/admin', adminRoutes);

// Health check & stats route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'India Temple Heritage & Pilgrimage Information Portal API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    stats: dbStore.getStats()
  });
});

// Start Server if run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚩 India Pilgrim Portal API Server Running on Port ${PORT}`);
    console.log(`🌐 Base URL: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });
}

module.exports = app;
