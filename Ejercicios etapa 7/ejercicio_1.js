// Ejercicio 1
// Consigna: crear una funcion que calcule la circunferencia de un circulo segun su radio

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function circunferencia(r) {
  return 2 * Math.PI * r
}

rl.question("Ingresa el radio: ", function(res) {
  let num = parseFloat(res)

  if (isNaN(num) || num < 0) {
    console.log("Entrada invalida")
  } else {
    console.log("La circunferencia es " + circunferencia(num))
  }

  rl.close()
})
