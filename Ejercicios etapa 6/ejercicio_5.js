const readLine = require("readline-sync");

const frase = readLine.question("Introduce una frase: ");

let contador = 0;
let i = 0;

while (i < frase.length) {
    let letra = frase[i].toLowerCase();

    if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
        contador = contador + 1;
    }

    i = i + 1;
}

console.log("El número de vocales es " + contador);
