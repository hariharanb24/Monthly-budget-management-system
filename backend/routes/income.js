const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { addIncome, getIncome, deleteIncome, validateIncome } = require('../controllers/incomeController');

router.post('/', authMiddleware, validateIncome, addIncome);
router.get('/', authMiddleware, getIncome);
router.delete('/:incomeId', authMiddleware, deleteIncome);

module.exports = router;
