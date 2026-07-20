const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

const getCategoryAnalytics = async (req, res) => {
  try {
    const data = await Transaction.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
          type: 'Expense'
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' }
        }
      },
      {
        $sort: {
          total: -1
        }
      }
    ]);

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getCategoryAnalytics
};