const { resolverSistema3x3 } = require('../models/ecu3VariablesModel');

exports.mostrarFormulario = (req, res) => {
    try {
        return res.render('ecu3Variables', {
        valores: {},
        resultado: null,
        error: null
        });
    } catch (err) {
        return res.status(500).render('ecu3Variables', {
        valores: {},
        resultado: null,
        error: 'No se pudo cargar el formulario. Intenta de nuevo.'
        });
    }
    };

    exports.procesarCalculo = (req, res) => {
    const valores = req.body || {};

    try {
        const campos = ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'd2', 'a3', 'b3', 'c3', 'd3'];
        const coef = {};

        for (const campo of campos) {
        const numero = parseFloat(valores[campo]);
        if (!Number.isFinite(numero)) {
            return res.status(400).render('ecu3Variables', {
            valores,
            resultado: null,
            error: 'Por favor, ingresa valores numéricos válidos en todos los campos.'
            });
        }
        coef[campo] = numero;
        }

        const resultado = resolverSistema3x3(coef);

        return res.render('ecu3Variables', {
        valores,
        resultado,
        error: null
        });
    } catch (err) {
        return res.status(500).render('ecu3Variables', {
        valores,
        resultado: null,
        error: 'Ocurrió un error al calcular el sistema 3x3.'
        });
    }
};