let numeros = [904, 55, 47, 888, 32, 32, 904, 62]
let NumeroRepetidos = []

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === numeros[i + 1]) {
        NumeroRepetidos.push(numeros[i])
    }
}

console.log(`Os numeros que se repetem são: ${NumeroRepetidos}`) //Nao sei porque so pegou o 32