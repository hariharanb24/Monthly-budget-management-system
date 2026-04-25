const { execute } = require('../config/database');

class Expense {
  static async create(expenseData) {
    const { user_id, amount, category, description, date } = expenseData;
    const query = 'INSERT INTO expenses (user_id, amount, category, description, date) VALUES (?, ?, ?, ?, ?)';
    const result = await execute(query, [user_id, amount, category, description, date]);
    return result.insertId;
  }

  static async getByUserId(userId, startDate = null, endDate = null) {
    let query = 'SELECT * FROM expenses WHERE user_id = ?';
    let params = [userId];

    if (startDate && endDate) {
      query += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    query += ' ORDER BY date DESC';
    return await execute(query, params);
  }

  static async deleteById(expenseId, userId) {
    const query = 'DELETE FROM expenses WHERE expense_id = ? AND user_id = ?';
    const result = await execute(query, [expenseId, userId]);
    return result.affectedRows > 0;
  }

  static async getTotalByUserId(userId, startDate = null, endDate = null) {
    let query = 'SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE user_id = ?';
    let params = [userId];

    if (startDate && endDate) {
      query += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    const result = await execute(query, params);
    return result[0].total;
  }

  static async getByCategory(userId, startDate = null, endDate = null) {
    let query = 'SELECT category, SUM(amount) as total FROM expenses WHERE user_id = ?';
    let params = [userId];

    if (startDate && endDate) {
      query += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    query += ' GROUP BY category ORDER BY total DESC';
    return await execute(query, params);
  }
}

module.exports = Expense;
