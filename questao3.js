let numeros = [60, 88, 3, 57, 3432, 8, 78]
let valor0 = numeros[0]

for (let i = 0; i < numeros.length; i++) {
    if (valor0 >= numeros[i]) {
        valor0 = numeros[i]
    }
}

console.log(`O menor número é ${valor0}`)