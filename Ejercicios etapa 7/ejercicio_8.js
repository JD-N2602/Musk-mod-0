// Ejercicio 8
// Consigna: determinar si un texto es palindromo sin considerar espacios

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa un texto: ", function(res) {
  let limpio = ""

  for (let i = 0; i < res.length; i++) {
    if (res[i] != " ") limpio += res[i].toLowerCase()
  }

  let rev = ""
  for (let i = limpio.length - 1; i >= 0; i--) {
    rev += limpio[i]
  }

  if (limpio == rev) {
    console.log("Es palindromo")
  } else {
    console.log("No es palindromo")
  }

  rl.close()
})
