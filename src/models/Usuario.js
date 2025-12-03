const db = require('../config/db');
const bcrypt = require('bcryptjs');

class Usuario {
  static async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows[0] || null;
  }

  static async create(nombre, email, password) {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
      [nombre, email, hashed]
    );
    return { id: result.insertId, nombre, email };
  }

  static async verifyPassword(email, password) {
    const user = await this.findByEmail(email);
    if (!user) return null;
    const match = await bcrypt.compare(password, user.password);
    return match ? { id: user.id, nombre: user.nombre, email: user.email } : null;
  }
}

module.exports = Usuario;