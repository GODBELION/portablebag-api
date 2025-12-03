const db = require('../config/db');

class Producto {
  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM productos WHERE activo = 1');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM productos WHERE id = ? AND activo = 1', [id]);
    return rows[0] || null;
  }
}

module.exports = Producto;