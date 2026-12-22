const express = require('express');
const fs = require('fs'); //FileSystem -> permite crear, leer, modificar y organizar archivos y carpetas en el so
const path = require('path'); //Construir, limpiar y analisar rutas de archivos

const app = express();
const PORT = process.env.PORT || 3000;

const HOST = '0.0.0.0'; // Acceso local y externo (para uso en un vps expuesto a internet)

//Motor de plantillas EJS servidas desde el directorio views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware globales
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Catalogo de las once entradas
const CATALOGO_ENTRADAS = [
  { codigo: 'E1', ruta: 'ecu2Variables',
    titulo: 'Ecuaciones 2 Incognitas', descripcion: 'Resolucion de sistemas lineales 2x2.'},
  { codigo: 'E2', ruta: 'ecu3Variables',
    titulo: 'Ecuaciones 3 Incognitas', descripcion: 'Resolución de Sistemas lineales 3x3.', disponible: true},
  { codigo: 'E3', ruta: 'determinantes',
    titulo: 'Determinantes', descripcion: 'Cálculo de determinantes de matrices cuadradas (2x2, 3x3).'},
  { codigo: 'E4', ruta: 'cosenos',
    titulo: 'Teorema de los Cosenos', descripcion: 'Cálculo de lados y ángulos en triángulos oblicuángulos.'},
  { codigo: 'E5', ruta: 'senos',
    titulo: 'Teorema de los Senos', descripcion: 'Relación proporcional entre lados y senos de ángulos.'},
  { codigo: 'E6', ruta: 'graficar',
    titulo: 'Graficas de Funciones', descripcion: 'Representación visual de funciones matemáticas.'},
  { codigo: 'E7', ruta: 'resEcu',
    titulo: 'Resolucion de Ecuaciones', descripcion: 'Calculo de raíces en ecuaciones algebraicas.'},
  { codigo: 'E8', ruta: 'areaRegular',
    titulo: 'Áreas Regulares', descripcion: 'Área de polígonos y figuras regulares.'},
  { codigo: 'E9', ruta: 'combinatoria',
    titulo: 'Factorial y Combinatoria', descripcion: ''},
  { codigo: 'E10', ruta: 'series',
    titulo: 'Series Numéricas', descripcion: 'Evaluación y suma parcial de sucesiones y series.'},
  { codigo: 'E11', ruta: 'areaTaylor',
    titulo: 'Integración y Taylor', descripcion: 'Aproximación de áreas y polinomios de Taylor.'},
];

// Carga automática de rutas desde /routes
const routesDir = path.join(__dirname, 'routes');
const rutasActivas = new Set();

if (fs.existsSync(routesDir)) {
  const archivos = fs.readdirSync(routesDir).filter((file) => file.endsWith('.js'));

  for (const archivo of archivos) {
    const nombreBase = archivo.replace(/(Route|Router)\.js$/i, '');
    const rutaArchivo = path.join(routesDir, archivo);

    try {
      const modulo = require(rutaArchivo);
      const router = typeof modulo === 'function' ? modulo : modulo.router;

      if (typeof router !== 'function') {
        console.warn(`[OMITIDO] ${archivo} no exportado un express.Router() válido.`);
        continue;
      }

      app.use(`/${nombreBase}`, router);
      rutasActivas.add(nombreBase);
      console.log(`[OK] Ruta montada: /${nombreBase} -> routes/${archivo}`);
    }catch (error) {
      console.error(`[ERROR DE CARGA] Falló routes/${archivo}:`, error.message);
    }
  }
}

console.log('Set:', [...rutasActivas], 'E2:', JSON.stringify(CATALOGO_ENTRADAS[1].ruta), 'Coincide:', rutasActivas.has(CATALOGO_ENTRADAS[1].ruta));


// Ruta principal (Portada CalcHub 11)
app.get('/', (req, res) => {
  const entradas =CATALOGO_ENTRADAS.map((item) =>({
    ...item,
    disponible: rutasActivas.has(item.ruta) || Boolean(item.disponible)
  }));

  res.render('index', {
    titulo: 'CalcHub 11 - Inicio',
    entradas,
    totalActivas: rutasActivas.size
  });
});

// Manejo de rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).render('index', {
    titulo: '404 - Módulo no encontrado',
    entradas: CATALOGO_ENTRADAS.map((item) => ({
      ...item,
      disponible: rutasActivas.has(item.ruta)
    })),
    totalAtivas: rutasActivas.size,
    alertaError: `La ruta "${req.originalUrl}" aún no está registrada o el módulo no ha sido integrado.`
  });
});

// Middleware global de manejo de errores (500)
app.use((err, req, res, next) => {
  console.error(`[ERROR EN MÓDULO ${req.originalUrl}]:`, err);

  const estado = err.status || 500;
  const mensaje = err.message || 'Error interno al procesar el cálculo matemático.';

  if (req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(estado).json({ error: mensaje });
  }

  res.status(estado).send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Error en Módulo | CalcHub 11</title>
      <link rel="stylesheet" href="/css/style.css">
    </head>
    <body>
      <main class="contenedor">
        <section class="error-card">
          <h1>Error en la ejecución del módulo (${estado})</h1>
          <p><strong>Ruta:</strong> ${req.originalUrl}</p>
          <p><strong>Detalle:</strong> ${mensaje}</p>
          <a href="/" class="btn-volver">← Volver a CalcHub 11</a>
        </section>
      </main>
    </body>
    </html>
  `);
});

// Red de seguridad contra excepciones no capturada en procesos asíncronos
process.on('uncaughtException', (err) => {
  console.error('[CRITICO] Excepción no capturada:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[CRITICO] Promesa rechazada sin manejar:', reason);
});

app.listen(PORT, HOST, () => {
  console.log(`CalcHub 11 escuchando en http://${HOST}:${PORT}`);
});