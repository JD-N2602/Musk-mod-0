const readLine = require("readline-sync");

const entrada = readLine.question("Introduce un año: ");
const año = parseInt(entrada);

let esBisiesto = false;

if (año % 4 === 0) {
    if (año % 100 === 0) {
        if (año % 400 === 0) {
            esBisiesto = true;
        } else {
            esBisiesto = false;
        }
    } else {
        esBisiesto = true;
    }
} else {
    esBisiesto = false;
}

if (esBisiesto === true) {
    console.log("El año " + año + " es bisiesto");
} else {
    console.log("El año " + año + " no es bisiesto");
}
