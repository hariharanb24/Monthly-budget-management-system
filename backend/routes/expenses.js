const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { addExpense, getExpenses, deleteExpense, validateExpense } = require('../controllers/expenseController');

router.post('/', authMiddleware, validateExpense, addExpense);
router.get('/', authMiddleware, getExpenses);
router.delete('/:expenseId', authMiddleware, deleteExpense);

module.exports = router;
