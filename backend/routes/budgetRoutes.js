const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
  createOrUpdateBudget,
  getBudget
} = require('../controllers/budgetController');

router.get('/', protect, getBudget);

router.post('/', protect, createOrUpdateBudget);

module.exports = router;