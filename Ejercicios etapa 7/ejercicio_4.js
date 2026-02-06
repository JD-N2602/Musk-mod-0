// Ejercicio 4
// Consigna: pedir una lista de numeros y mostrar la suma y la media

const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Ingresa numeros separados por espacio: ", function(res) {
  let partes = res.split(" ")
  let nums = []

  for (let i = 0; i < partes.length; i++) {
    let n = parseFloat(partes[i])
    if (!isNaN(n)) nums.push(n)
  }

  let suma = 0
  for (let i = 0; i < nums.length; i++) {
    suma += nums[i]
  }

  let media = suma / nums.length

  console.log("Suma: " + suma)
  console.log("Media: " + media)

  rl.close()
})
