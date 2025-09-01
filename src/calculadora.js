function somarDoisNumeros(v1, v2) {
    const resultado = v1 + v2
    return resultado
}

function calcurarMediaDeDoisNumeros(v1, v2) {
    // Soma todos os valores
    const resultadoSomaDeDoisValores = somarDoisNumeros(v1, v2)

    // Divide pela quantidade de números informados
    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisValores / 2

    // Retornar o resultado
    return resultadoDaMediaDeDoisValores
}

module.exports = {
    somarDoisNumeros, 
    calcurarMediaDeDoisNumeros
}