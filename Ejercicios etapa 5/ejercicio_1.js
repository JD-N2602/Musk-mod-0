// Secuencia original (Fibonacci)
let secuencia = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

function multiplicarArray(arr, factor) {
    let resultado = [];
    for (let i = 0; i < arr.length; i++) {
        resultado[i] = arr[i] * factor;
    }
    return resultado;
}

let factor = 2;

let nuevaSecuencia = multiplicarArray(secuencia, factor);

console.log("Secuencia original:", secuencia);
console.log("Secuencia multiplicada por " + factor + ":", nuevaSecuencia);
