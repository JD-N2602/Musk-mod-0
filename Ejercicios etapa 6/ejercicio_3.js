const readLine = require("readline-sync");

const input = readLine.question("Introduce un número: ");

const num = parseInt(input);

let resultado = 1

for (let contador = 1; contador <= num; contador++ ) {
    resultado = resultado * contador;
}

console.log ("El factorial de " + num + " es " + resultado);