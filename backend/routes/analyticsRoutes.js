const express = require('express');
const router = express.Router();

const { getCategoryAnalytics } = require('../controllers/analyticsController');
const protect = require('../middleware/authMiddleware');

router.get('/category', protect, getCategoryAnalytics);

module.exports = router;