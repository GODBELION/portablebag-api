const express = require('express');
const { obtenerCarrito, agregarAlCarrito, eliminarDelCarrito } = require('../controllers/carritoController');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth); // todas requieren autenticación

router.get('/', obtenerCarrito);
router.post('/', agregarAlCarrito);
router.delete('/:productoId', eliminarDelCarrito);

module.exports = router;