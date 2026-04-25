const { body, validationResult } = require('express-validator');
const Income = require('../models/Income');

const addIncome = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { amount, source, date } = req.body;
    const user_id = req.user.userId;

    const incomeData = {
      user_id,
      amount: parseFloat(amount),
      source,
      date
    };

    const incomeId = await Income.create(incomeData);

    res.status(201).json({
      message: 'Income added successfully',
      incomeId
    });
  } catch (error) {
    console.error('Add income error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getIncome = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { startDate, endDate } = req.query;

    const income = await Income.getByUserId(user_id, startDate, endDate);

    res.json({
      message: 'Income retrieved successfully',
      income
    });
  } catch (error) {
    console.error('Get income error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteIncome = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { incomeId } = req.params;

    const deleted = await Income.deleteById(incomeId, user_id);

    if (!deleted) {
      return res.status(404).json({ message: 'Income not found or unauthorized' });
    }

    res.json({
      message: 'Income deleted successfully'
    });
  } catch (error) {
    console.error('Delete income error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const validateIncome = [
  body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
  body('source').trim().isLength({ min: 1 }).withMessage('Source is required'),
  body('date').isISO8601().withMessage('Please enter a valid date')
];

module.exports = {
  addIncome,
  getIncome,
  deleteIncome,
  validateIncome
};
