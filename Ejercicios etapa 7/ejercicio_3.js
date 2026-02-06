// Ejercicio 3
// Consigna: mostrar circunferencia y area usando funciones

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function circunferencia(r) {
  return 2 * Math.PI * r
}

function area(r) {
  return Math.PI * r * r
}

rl.question("Ingresa el radio: ", function(res) {
  let num = parseFloat(res)

  if (isNaN(num)) {
    console.log("Entrada invalida")
  } else {
    console.log("Circunferencia: " + circunferencia(num))
    console.log("Area: " + area(num))
  }

  rl.close()
})
