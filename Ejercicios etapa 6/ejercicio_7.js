const readLine = require("readline-sync");

const entrada = readLine.question("Introduce la altura del triángulo: ");
const altura = parseInt(entrada);

let i = 1;

while (i <= altura) {
    let linea = "";
    let j = 1;

    while (j <= (i * 2 - 1)) {
        linea = linea + "*";
        j = j + 1;
    }

    console.log(linea);
    i = i + 1;
}
