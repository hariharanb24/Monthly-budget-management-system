const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { getSummary, getTransactions } = require('../controllers/dashboardController');

router.get('/summary', authMiddleware, getSummary);
router.get('/transactions', authMiddleware, getTransactions);

module.exports = router;
