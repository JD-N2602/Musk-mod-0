const readLine = require("readline-sync");

const numero = readLine.question("Introduce un número: ");
const num = parseInt(numero);

let i = 1;

while (i <= 10) {
    let resultado = num * i;
    console.log(num + " x " + i + " = " + resultado);
    i = i + 1;
}
