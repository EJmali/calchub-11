const express = require('express');
const router = express.Router();
const ecu3Controller = require('../controllers/ecu3VariablesController');

router.get('/', ecu3Controller.mostrarFormulario);
router.post('/', ecu3Controller.procesarCalculo);

module.exports = router;