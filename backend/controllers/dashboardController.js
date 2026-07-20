const Transaction = require("../models/Transaction");

const getDashboard = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user.id
        }).sort({ date: -1 });

        // Calculate total income
        const totalIncome = transactions
            .filter(transaction => transaction.type === "Income")
            .reduce((sum, transaction) => sum + transaction.amount, 0);

        // Calculate total expense
        const totalExpense = transactions
            .filter(transaction => transaction.type === "Expense")
            .reduce((sum, transaction) => sum + transaction.amount, 0);

        // Current balance
        const currentBalance = totalIncome - totalExpense;

        // Recent 5 transactions
        const recentTransactions = transactions.slice(0, 5);

        // Find top spending category
        const expenseTransactions = transactions.filter(
            transaction => transaction.type === "Expense"
        );

        const categoryTotals = {};

        expenseTransactions.forEach(transaction => {
            categoryTotals[transaction.category] =
                (categoryTotals[transaction.category] || 0) +
                transaction.amount;
        });

        let topSpendingCategory = "None";
        let maxAmount = 0;

        for (const category in categoryTotals) {
            if (categoryTotals[category] > maxAmount) {
                maxAmount = categoryTotals[category];
                topSpendingCategory = category;
            }
        }

        res.status(200).json({
            currentBalance,
            totalIncome,
            totalExpense,
            totalSavings: currentBalance,
            recentTransactions,
            topSpendingCategory
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboard
};