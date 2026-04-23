let numeros = [40, 78, 56, 33, 22]
let SomaTotal = 0

for (let i = 0; i < numeros.length; i++) {
    SomaTotal += numeros[i]
}

let media = SomaTotal / numeros.length

console.log(`A média é ${media}`)