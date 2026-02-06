// Ejercicio 7
// Consigna: convertir un texto en una matriz de ancho 5

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa un texto: ", function(res) {
  let palabras = res.split(" ")
  let matriz = []

  for (let i = 0; i < palabras.length; i += 5) {
    let fila = []
    for (let j = i; j < i + 5 && j < palabras.length; j++) {
      fila.push(palabras[j])
    }
    matriz.push(fila)
  }

  console.log(matriz)
  rl.close()
})
