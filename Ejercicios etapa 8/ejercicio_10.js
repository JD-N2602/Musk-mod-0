//ejercicio 10 implementar una funcion que verifique si una secuencia de parentesis corchetes y llaves es valida

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function secuenciaValida(texto) {
    let pila = [];
    let pares = {
        ")": "(",
        "]": "[",
        "}": "{"
    };

    for (let caracter of texto) {
        if (caracter === "(" || caracter === "[" || caracter === "{") {
            pila.push(caracter);
        } else {
            if (pila.length === 0) {
                return false;
            }

            if (pila.pop() !== pares[caracter]) {
                return false;
            }
        }
    }

    return pila.length === 0;
}

rl.question("Introduce una secuencia: ", (texto) => {
    if (secuenciaValida(texto)) {
        console.log("Secuencia correcta.");
    } else {
        console.log("Secuencia incorrecta.");
    }
    rl.close();
});
