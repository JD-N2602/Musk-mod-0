const readLine = require("readline-sync");

const input = readLine.question("Introduce un número: ");

const num = parseInt(input);

if (isNaN(num)) {
    console.log("No es un número" );
} else {

if (num >= 0) {
    console.log("El numero es positivo")

if (num % 2 === 0)
    console.log("Es par")   

if (num % 2 !== 0)
    console.log("Es impar")
}

if (num < 0) {
    console.log("El numero es negativo")

if (num % 2 === 0)
    console.log("Es par")

if (num % 2 !== 0)
    console.log("Es impar")
}

}
