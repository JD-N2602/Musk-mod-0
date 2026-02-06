// Ejercicio 2
// Consigna: crear una funcion que calcule el area de un circulo segun su radio

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function area(r) {
  return Math.PI * r * r
}

rl.question("Ingresa el radio: ", function(res) {
  let num = parseFloat(res)

  if (isNaN(num) || num < 0) {
    console.log("Entrada invalida")
  } else {
    console.log("El area es " + area(num))
  }

  rl.close()
})
