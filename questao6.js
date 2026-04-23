let numeros = [60, 88, 3, 57, 3432, 8, 78]
let par = []
let SomaPares = 0

for (let i = 0; i <= numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        console.log(numeros[i] + " é par")
        par.push(numeros[i])
        
    }
}

for (let h = 0; h < par.length; h++) {
    SomaPares += par[h]
}

console.log(SomaPares)

