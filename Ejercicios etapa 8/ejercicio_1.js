//ejercicio 1 implementar una funcion que reciba un texto y devuelva las palabras que se repiten

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function palabrasRepetidas(texto) {
    let palabras = texto.toLowerCase().split(" ");
    let contador = {};
    let repetidas = [];

    for (let palabra of palabras) {
        if (contador[palabra]) {
            contador[palabra]++;
        } else {
            contador[palabra] = 1;
        }
    }

    for (let palabra in contador) {
        if (contador[palabra] > 1) {
            repetidas.push(palabra);
        }
    }

    return repetidas;
}

rl.question("Introduce un texto: ", (texto) => {
    let resultado = palabrasRepetidas(texto);

    if (resultado.length === 0) {
        console.log("No se repite ninguna palabra.");
    } else {
        console.log("Se repiten las siguientes palabras:", resultado.join(", "));
    }

    rl.close();
});
