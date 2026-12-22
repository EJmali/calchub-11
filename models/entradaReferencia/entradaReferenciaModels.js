// Devolviendo un mensaje fijo para validar el flujo GET
function obtenerSaludo() {
  return ("Hola a este es mi modulo de referencia!");
}

// validacion de metodo o flujo POST
function enviarSaludoPersonalizado(nombre) {
  const textoLimpio = (nombre || '').trim();
  const destinatario = (textoLimpio || 'equipo');
  return `Hola, ${destinatario} el dato va por la ruta: controlador, modelo y vista.`;
}

module.exports = {
  obtenerSaludo,
  enviarSaludoPersonalizado
}
