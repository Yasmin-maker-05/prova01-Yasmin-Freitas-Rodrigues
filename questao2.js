let numeros = [67, 89, 44, 62, 45, 88, 99, 1298, 7864, 333]
let impar = []
let par = []

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] %2 === 0) {
        console.log(`${numeros[i]} é par`)
        par.push(numeros[i])
    } else {
        console.log(`${numeros[i]} é ímpar`)
        impar.push(numeros[i])
    }
}

console.log(`Temos ${impar.length} números ímpares e ${par.length} números pares`)