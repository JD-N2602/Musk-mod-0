const readLine = require("readline-sync");

let num = -1;

while (num < 0 || num > 10 || isNaN(num)) {
    const entrada = readLine.question("Introduce un número del 0 al 10: ");
    num = parseInt(entrada);
}

let palabra = "";

if (num === 0) palabra = "Cero";
else if (num === 1) palabra = "Uno";
else if (num === 2) palabra = "Dos";
else if (num === 3) palabra = "Tres";
else if (num === 4) palabra = "Cuatro";
else if (num === 5) palabra = "Cinco";
else if (num === 6) palabra = "Seis";
else if (num === 7) palabra = "Siete";
else if (num === 8) palabra = "Ocho";
else if (num === 9) palabra = "Nueve";
else if (num === 10) palabra = "Diez";

console.log(palabra);
