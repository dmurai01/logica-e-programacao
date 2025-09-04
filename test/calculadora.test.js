const { somarDoisNumeros } = require('../src/calculadora.js');
// const { calcurarMediaDeDoisNumeros } = require('../src/calculadora.js');
const { expect } = require('chai');

describe('Teste da função de Soma', () => {
    it('A função deve ser capaz de somar dois números positivos', () => {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(5, 4)

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(9)
    });

    it('A função deve ser capaz de somar um número positivo e um negativo', () => {
        const resultadoDaSoma = somarDoisNumeros(5, -4)

        expect(resultadoDaSoma).to.equal(1)
    });


});