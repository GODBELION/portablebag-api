const Pedido = require('../models/Pedido');

const crearPedido = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const { direccion, metodoPago, total, items } = req.body;

    if (!direccion || !metodoPago || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Datos incompletos para crear pedido' });
    }

    const pedido = await Pedido.create(usuarioId, direccion, metodoPago, total, items);
    res.status(201).json({ mensaje: 'Pedido creado exitosamente', pedido });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear pedido' });
  }
};

const listarPedidos = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;
    const pedidos = await Pedido.findByUsuarioId(usuarioId);
    res.json(pedidos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
};

module.exports = { crearPedido, listarPedidos };