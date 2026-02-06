// ejercicio 5 implementar una funcion que invierta una palabra usando una pila

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function invertirPalabra(palabra) {
    let pila = [];
    let resultado = "";

    for (let letra of palabra) {
        pila.push(letra);
    }

    while (pila.length > 0) {
        resultado += pila.pop();
    }

    return resultado;
}

rl.question("Introduce una palabra: ", (palabra) => {
    console.log("La palabra invertida es", invertirPalabra(palabra));
    rl.close();
});
