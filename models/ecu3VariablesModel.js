function calcularDeterminante3x3(m) {
    return (
        m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
        m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
        m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
}

function resolverSistema3x3(coef) {
    const { a1, b1, c1, d1, a2, b2, c2, d2, a3, b3, c3, d3 } = coef;

    // Matriz principal A
    const matrizA = [
        [a1, b1, c1],
        [a2, b2, c2],
        [a3, b3, c3]
    ];

    // Matrices sustituyendo cada columna por los términos independientes (d)
    const matrizX = [
        [d1, b1, c1],
        [d2, b2, c2],
        [d3, b3, c3]
    ];

    const matrizY = [
        [a1, d1, c1],
        [a2, d2, c2],
        [a3, d3, c3]
    ];

    const matrizZ = [
        [a1, b1, d1],
        [a2, b2, d2],
        [a3, b3, d3]
    ];

    const detA = calcularDeterminante3x3(matrizA);
    const detX = calcularDeterminante3x3(matrizX);
    const detY = calcularDeterminante3x3(matrizY);
    const detZ = calcularDeterminante3x3(matrizZ);

    if (detA === 0) {
        const tipo =
        detX === 0 && detY === 0 && detZ === 0
            ? 'Sistema compatible indeterminado (infinitas soluciones).'
            : 'Sistema incompatible (no tiene solución).';

        return {
        tieneSolucionUnica: false,
        mensaje: tipo,
        detA,
        detX,
        detY,
        detZ
        };
    }

    return {
        tieneSolucionUnica: true,
        x: Number((detX / detA).toFixed(4)),
        y: Number((detY / detA).toFixed(4)),
        z: Number((detZ / detA).toFixed(4)),
        detA,
        detX,
        detY,
        detZ
    };
}

module.exports = { resolverSistema3x3 };
