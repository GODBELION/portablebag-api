let carritos = {}; // { usuarioId: [{ productoId, cantidad }] }

const obtenerCarrito = (req, res) => {
  const usuarioId = req.usuario.id;
  const carrito = carritos[usuarioId] || [];
  res.json({ items: carrito, total: 0 }); // total se calcula en frontend
};

const agregarAlCarrito = (req, res) => {
  const usuarioId = req.usuario.id;
  const { productoId, cantidad = 1 } = req.body;

  if (!carritos[usuarioId]) carritos[usuarioId] = [];

  const item = carritos[usuarioId].find(i => i.productoId == productoId);
  if (item) {
    item.cantidad += cantidad;
  } else {
    carritos[usuarioId].push({ productoId, cantidad });
  }

  res.json({ mensaje: 'Producto agregado al carrito', carrito: carritos[usuarioId] });
};

const eliminarDelCarrito = (req, res) => {
  const usuarioId = req.usuario.id;
  const { productoId } = req.params;

  if (carritos[usuarioId]) {
    carritos[usuarioId] = carritos[usuarioId].filter(i => i.productoId != productoId);
  }

  res.json({ mensaje: 'Producto eliminado', carrito: carritos[usuarioId] || [] });
};

module.exports = { obtenerCarrito, agregarAlCarrito, eliminarDelCarrito };