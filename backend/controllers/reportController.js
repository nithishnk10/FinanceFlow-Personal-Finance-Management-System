const Transaction = require('../models/Transaction');

const getMonthlyReport = async (req, res) => {

  try {

    const transactions = await Transaction.find({
      user: req.user.id
    });

    let totalIncome = 0;
    let totalExpense = 0;

    const categoryTotals = {};

    transactions.forEach(transaction => {

      if (transaction.type === 'Income') {
        totalIncome += transaction.amount;
      } else {
        totalExpense += transaction.amount;

        categoryTotals[transaction.category] =
          (categoryTotals[transaction.category] || 0) +
          transaction.amount;
      }

    });

    let topCategory = 'N/A';
    let max = 0;

    for (const category in categoryTotals) {
      if (categoryTotals[category] > max) {
        max = categoryTotals[category];
        topCategory = category;
      }
    }

    res.json({
      totalIncome,
      totalExpense,
      totalSavings: totalIncome - totalExpense,
      totalTransactions: transactions.length,
      topSpendingCategory: topCategory
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};

module.exports = {
  getMonthlyReport
};