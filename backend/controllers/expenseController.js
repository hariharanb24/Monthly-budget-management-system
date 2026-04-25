const { body, validationResult } = require('express-validator');
const Expense = require('../models/Expense');

const addExpense = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { amount, category, description, date } = req.body;
    const user_id = req.user.userId;

    const expenseData = {
      user_id,
      amount: parseFloat(amount),
      category,
      description,
      date
    };

    const expenseId = await Expense.create(expenseData);

    res.status(201).json({
      message: 'Expense added successfully',
      expenseId
    });
  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getExpenses = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { startDate, endDate } = req.query;

    const expenses = await Expense.getByUserId(user_id, startDate, endDate);

    res.json({
      message: 'Expenses retrieved successfully',
      expenses
    });
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { expenseId } = req.params;

    const deleted = await Expense.deleteById(expenseId, user_id);

    if (!deleted) {
      return res.status(404).json({ message: 'Expense not found or unauthorized' });
    }

    res.json({
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const validateExpense = [
  body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
  body('category').trim().isLength({ min: 1 }).withMessage('Category is required'),
  body('date').isISO8601().withMessage('Please enter a valid date')
];

module.exports = {
  addExpense,
  getExpenses,
  deleteExpense,
  validateExpense
};
