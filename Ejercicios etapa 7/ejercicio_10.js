// Ejercicio 10
// Consigna: trasponer una matriz

function trasponer(m) {
  let filas = m.length
  let cols = m[0].length
  let t = []

  for (let i = 0; i < cols; i++) {
    let fila = []
    for (let j = 0; j < filas; j++) {
      fila.push(m[j][i])
    }
    t.push(fila)
  }

  return t
}

let matriz = [
  [0,1,2],
  [3,4,5],
  [6,7,8]
]

console.log(trasponer(matriz))
