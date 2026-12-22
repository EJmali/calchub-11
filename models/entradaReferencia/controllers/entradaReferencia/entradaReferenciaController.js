const {
  obtenerSaludoInicial,
  crearSaludoPersonalizado
} = require('../../models/entradaReferencia/entradaReferenciaModels');

// GET /holaMundo -> Pide el saludo al modelo y muestra la vista
function mostrarVista(req, res) {
  res.render('entradaReferenciaView', {
    titulo: 'Entrada de Referencia | CalcHub 11',
    cssModulo: 'entradaReferencia',
    mensaje: obtenerSaludoInicial(),
    nombre: '',
    error: null
  });
}

// POST /entradaReferencia -> Pasa req.body.nombre al modelo y vuelve a renderizar
function enviarSaludo(req, res) {
  try {
    const nombre = req.body.nombre || '';
    const mensaje = crearSaludoPersonalizado(nombre);

    res.render('entradaReferenciaView', {
      titulo: 'entradaReferencia | CalcHub 11',
      cssModulo: 'entradaReferencia',
      mensaje,
      nombre,
      error: null
    });
  } catch (err) {
    res.status(500).render('entradaReferenciaView', {
      titulo: 'entradaReferencia | CalcHub 11',
      cssModulo: 'entradaReferencia',
      mensaje: null,
      nombre: '',
      error: err.message
    });
  }
}

module.exports = {
  mostrarVista,
  enviarSaludo
};
