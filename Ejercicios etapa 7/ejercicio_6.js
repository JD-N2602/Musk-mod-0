// Ejercicio 6
// Consigna: crear una matriz n x n con numeros consecutivos empezando en 1

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa un numero: ", function(res) {
  let n = parseInt(res)
  let matriz = []
  let cont = 1

  for (let i = 0; i < n; i++) {
    let fila = []
    for (let j = 0; j < n; j++) {
      fila.push(cont)
      cont++
    }
    matriz.push(fila)
  }

  console.log(matriz)
  rl.close()
})
