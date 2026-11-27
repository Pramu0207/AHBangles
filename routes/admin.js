const express = require('express');
const db = require('../data/db');

const router = express.Router();

// GET Admin Dashboard Analytics & Sales Reports
router.get('/stats', (req, res) => {
  try {
    const stats = db.getStats();
    res.json({
      success: true,
      stats
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET Categories
router.get('/categories', (req, res) => {
  try {
    res.json({
      success: true,
      categories: db.getCategories()
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
