// Ejercicio 9
// Consigna: crear una matriz n x n donde cada valor sea i * j

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa un numero: ", function(res) {
  let n = parseInt(res)
  let matriz = []

  for (let i = 0; i < n; i++) {
    let fila = []
    for (let j = 0; j < n; j++) {
      fila.push(i * j)
    }
    matriz.push(fila)
  }

  console.log(matriz)
  rl.close()
})
