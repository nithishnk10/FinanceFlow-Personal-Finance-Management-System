const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

const createOrUpdateBudget = async (req, res) => {

  try {

    const { amount } = req.body;

    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();

    let budget = await Budget.findOne({
      user: req.user.id,
      month,
      year
    });

    if (budget) {

      budget.amount = amount;

      await budget.save();

      return res.status(200).json(budget);

    }

    budget = await Budget.create({

      user: req.user.id,
      amount,
      month,
      year

    });

    res.status(201).json(budget);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getBudget = async (req, res) => {
  try {

    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();
    const transactions = await Transaction.find({
      user: req.user.id,
      type: 'Expense',
      date: {
        $gte: new Date(year, month - 1, 1),
        $lt: new Date(year, month, 1)
      }
    });

    const totalSpent = transactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );

    const budget = await Budget.findOne({
      user: req.user.id,
      month,
      year
    });

    if (!budget) {
      return res.json({
        amount: 0,
        totalSpent,
        remaining: 0,
        percentageUsed: 0
      });
    }

    const remaining = budget.amount - totalSpent;

    const percentageUsed =
      budget.amount > 0
        ? (totalSpent / budget.amount) * 100
        : 0;

    res.json({
      ...budget.toObject(),
      totalSpent,
      remaining,
      percentageUsed: Math.min(percentageUsed, 100)
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createOrUpdateBudget,
  getBudget
};