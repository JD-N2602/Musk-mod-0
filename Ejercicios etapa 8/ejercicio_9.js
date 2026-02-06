// ejercicio 9 implementar una funcion que indique si los parentesis estan balanceados

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function parentesisBalanceados(texto) {
    let contador = 0;

    for (let caracter of texto) {
        if (caracter === "(") {
            contador++;
        }
        if (caracter === ")") {
            contador--;
        }
        if (contador < 0) {
            return false;
        }
    }

    return contador === 0;
}

rl.question("Introduce un texto: ", (texto) => {
    if (parentesisBalanceados(texto)) {
        console.log("Están balanceados.");
    } else {
        console.log("No están balanceados.");
    }
    rl.close();
});
