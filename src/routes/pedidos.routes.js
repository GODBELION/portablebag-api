const express = require('express');
const { crearPedido, listarPedidos } = require('../controllers/pedidoController');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.post('/', crearPedido);
router.get('/', listarPedidos);

module.exports = router;