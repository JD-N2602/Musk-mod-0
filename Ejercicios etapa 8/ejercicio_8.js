// ejercicio 8 implementar una funcion que determine si un numero es primo

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function esPrimo(numero) {
    if (numero <= 1) {
        return false;
    }

    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false;
        }
    }

    return true;
}

rl.question("Introduce un número: ", (num) => {
    let numero = parseInt(num);
    if (esPrimo(numero)) {
        console.log(numero, "es primo.");
    } else {
        console.log(numero, "no es primo.");
    }
    rl.close();
});
