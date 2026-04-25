const { execute } = require('../config/database');

class User {
  static async create(userData) {
    const { name, email, password } = userData;
    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    const result = await execute(query, [name, email, password]);
    return result.insertId;
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const users = await execute(query, [email]);
    return users[0];
  }

  static async findById(userId) {
    const query = 'SELECT user_id, name, email, created_at FROM users WHERE user_id = ?';
    const users = await execute(query, [userId]);
    return users[0];
  }
}

module.exports = User;
