const { somarDoisNumeros } = require('../src/calculadora.js')
const { calcurarMediaDeDoisNumeros } = require('../src/calculadora.js')

const resultadoDaSoma = somarDoisNumeros(5, 3)
console.log(`Resultado da soma: ${resultadoDaSoma}`)

const resultadoDaMedia = calcurarMediaDeDoisNumeros(15, 30)
console.log(`Resultado da média: ${resultadoDaMedia}`)