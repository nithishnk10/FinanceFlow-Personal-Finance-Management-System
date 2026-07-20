const Transaction = require("../models/Transaction");

// Create Transaction
const createTransaction = async (req, res) => {
    try {
        const {
            type,
            amount,
            category,
            paymentMethod,
            description,
            date
        } = req.body;

        const transaction = await Transaction.create({
            user: req.user.id,
            type,
            amount,
            category,
            paymentMethod,
            description,
            date
        });

        res.status(201).json({
            message: "Transaction created successfully",
            transaction
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Transactions
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user.id
        }).sort({ date: -1 });

        res.status(200).json(transactions);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getTransactionById = async (req, res) => {

    try {

        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json(transaction);

    } catch (error) {

          console.error("getTransactionById Error:", error);

          res.status(500).json({
              message: error.message
          });

      }

};

// Update Transaction
const updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Transaction updated successfully",
            transaction: updatedTransaction
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Transaction
const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        await transaction.deleteOne();

        res.status(200).json({
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createTransaction,
    getTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction
};