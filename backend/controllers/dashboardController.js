// CONTROLLER for the dashboard.
// routes/index.js mounts this at /api/dashboard, so '/' below means GET /api/dashboard.
const express = require('express');
const router = express.Router();
const dashboardService = require('../services/dashboardService');

// GET /api/dashboard
router.get('/', async (req, res, next) => {
  try {
    const counts = await dashboardService.getDashboardCounts();
    res.json(counts);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
