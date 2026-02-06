const readLine = require("readline-sync");

const entradaAltura = readLine.question("Introduce la altura del rectángulo: ");
const entradaAnchura = readLine.question("Introduce la anchura del rectángulo: ");

const altura = parseInt(entradaAltura);
const anchura = parseInt(entradaAnchura);

let fila = 1;

while (fila <= altura) {
    let linea = "";
    let col = 1;

    while (col <= anchura) {
        if (fila === 1 || fila === altura) {
            linea = linea + "*";
        } else {
            if (col === 1 || col === anchura) {
                linea = linea + "*";
            } else {
                linea = linea + " ";
            }
        }

        col = col + 1;
    }

    console.log(linea);
    fila = fila + 1;
}
