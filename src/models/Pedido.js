const db = require('../config/db');

class Pedido {
  static async create(usuarioId, direccion, metodoPago, total, items) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      const [result] = await connection.execute(
        'INSERT INTO pedidos (usuario_id, direccion, metodo_pago, total, estado) VALUES (?, ?, ?, ?, "pendiente")',
        [usuarioId, direccion, metodoPago, total]
      );
      const pedidoId = result.insertId;

      const itemsValues = items.map(item => [pedidoId, item.productoId, item.cantidad, item.precio]);
      await connection.query(
        'INSERT INTO items_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES ?',
        [itemsValues]
      );

      await connection.commit();
      return { id: pedidoId, usuario_id: usuarioId, total };
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  }

  static async findByUsuarioId(usuarioId) {
    const [rows] = await db.execute(
      `SELECT id, direccion, metodo_pago, total, estado, fecha
       FROM pedidos WHERE usuario_id = ? ORDER BY fecha DESC`,
      [usuarioId]
    );
    return rows;
  }
}

module.exports = Pedido;