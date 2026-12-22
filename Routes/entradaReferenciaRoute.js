const express = require('express');
const router = express.Router();

const {
  mostrarVista,
  enviarSaludo
} = require('../controllers/entradaReferencia/entradaReferenciaController');

// Rutas relativas al prefijo /entradaReferencia
router.get('/', mostrarVista);
router.post('/', enviarSaludo);

module.exports = router;
