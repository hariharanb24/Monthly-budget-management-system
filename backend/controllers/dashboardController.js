const Income = require('../models/Income');
const Expense = require('../models/Expense');

const getSummary = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { startDate, endDate } = req.query;

    console.log('Getting summary for user:', user_id, 'with dates:', { startDate, endDate });

    const totalIncome = await Income.getTotalByUserId(user_id, startDate, endDate);
    const totalExpenses = await Expense.getTotalByUserId(user_id, startDate, endDate);
    const expensesByCategory = await Expense.getByCategory(user_id, startDate, endDate);

    console.log('Expenses by category:', expensesByCategory);

    const balance = totalIncome - totalExpenses;

    res.json({
      message: 'Summary retrieved successfully',
      summary: {
        totalIncome: parseFloat(totalIncome),
        totalExpenses: parseFloat(totalExpenses),
        balance: parseFloat(balance),
        expensesByCategory
      }
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getTransactions = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { startDate, endDate } = req.query;

    const income = await Income.getByUserId(user_id, startDate, endDate);
    const expenses = await Expense.getByUserId(user_id, startDate, endDate);

    const transactions = [
      ...income.map(item => ({ ...item, type: 'income' })),
      ...expenses.map(item => ({ ...item, type: 'expense' }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({
      message: 'Transactions retrieved successfully',
      transactions
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getSummary,
  getTransactions
};
