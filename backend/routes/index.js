// The ONLY file in routes/. It lists which controller handles which URL prefix.
// server.js mounts this at /api. To add a new feature later, add one line here.
const express = require('express');
const router = express.Router();

const requestController = require('../controllers/requestController');
const dashboardController = require('../controllers/dashboardController');

router.use('/requests', requestController);   // /api/requests...
router.use('/dashboard', dashboardController); // /api/dashboard...

module.exports = router;
