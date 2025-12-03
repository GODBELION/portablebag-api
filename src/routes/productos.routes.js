const express = require('express');
const { listarProductos, obtenerProducto } = require('../controllers/productoController');
const router = express.Router();

router.get('/', listarProductos);
router.get('/:id', obtenerProducto);

module.exports = router;