const express = require('express');
const { getDashboardSummary } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/dashboard-summary', authenticate, authorize('ADMIN'), getDashboardSummary);

module.exports = router;
