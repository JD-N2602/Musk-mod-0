// Ejercicio 5
// Consigna: detectar elementos repetidos de una lista

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa elementos separados por espacio: ", function(res) {
  let arr = res.split(" ")
  let repetidos = []

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] == arr[j] && repetidos.indexOf(arr[i]) == -1) {
        repetidos.push(arr[i])
      }
    }
  }

  if (repetidos.length == 0) {
    console.log("No hay repetidos")
  } else {
    console.log("Repetidos: " + repetidos.join(" "))
  }

  rl.close()
})
