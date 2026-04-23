let palavra = "Macarrao"
let vogais = ["a", "e", "i", "o", "u"]
let TotalVogais = 0

palavra = palavra.toLowerCase()

for (let i = 0; i < vogais.length; i++) {
    if (palavra.includes(vogais[i])) {
        TotalVogais = TotalVogais + 1
    }
}

console.log(`Temos ${TotalVogais} vogais na palavra ${palavra}`)

//Nao sei pq ele nao entende que eu quero que toda vez que aparecer uma vogal tem q somar +1 no total