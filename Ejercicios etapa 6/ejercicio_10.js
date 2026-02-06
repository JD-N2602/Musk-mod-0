const readLine = require("readline-sync");

const numeroSecreto = Math.floor(Math.random() * 10) + 1;

console.log("He pensado un número del 1 al 10. ¡Intenta adivinarlo!");

let intentos = 0;
let adivinado = false;

while (adivinado === false) {
    const entrada = readLine.question("Adivina: ");
    const numero = parseInt(entrada);

    intentos = intentos + 1;

    if (numero === numeroSecreto) {
        adivinado = true;
        console.log("¡Correcto! Has necesitado " + intentos + " intentos");
    } else {
        console.log("¡Fallo!");
    }
}
