const { execute } = require('../config/database');

class Income {
  static async create(incomeData) {
    const { user_id, amount, source, date } = incomeData;
    const query = 'INSERT INTO income (user_id, amount, source, date) VALUES (?, ?, ?, ?)';
    const result = await execute(query, [user_id, amount, source, date]);
    return result.insertId;
  }

  static async getByUserId(userId, startDate = null, endDate = null) {
    let query = 'SELECT * FROM income WHERE user_id = ?';
    let params = [userId];

    if (startDate && endDate) {
      query += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    query += ' ORDER BY date DESC';
    return await execute(query, params);
  }

  static async deleteById(incomeId, userId) {
    const query = 'DELETE FROM income WHERE income_id = ? AND user_id = ?';
    const result = await execute(query, [incomeId, userId]);
    return result.affectedRows > 0;
  }

  static async getTotalByUserId(userId, startDate = null, endDate = null) {
    let query = 'SELECT COALESCE(SUM(amount), 0) as total FROM income WHERE user_id = ?';
    let params = [userId];

    if (startDate && endDate) {
      query += ' AND date BETWEEN ? AND ?';
      params.push(startDate, endDate);
    }

    const result = await execute(query, params);
    return result[0].total;
  }
}

module.exports = Income;
