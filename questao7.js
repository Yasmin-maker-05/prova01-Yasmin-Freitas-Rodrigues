let numeros = [904, 55, 47, 888, 32, 32, 904, 62]
let SOMADOR = 1
let NumeroRepetidos = []

do {
for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] === numeros[SOMADOR]) {
            NumeroRepetidos.push(numeros[i])
        }
        SOMADOR++
}
} while (SOMADOR <= numeros.length && numeros[i] <= numeros)

console.log(`Os numeros que se repetem são: ${NumeroRepetidos}`)