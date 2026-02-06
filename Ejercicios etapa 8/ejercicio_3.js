//ejercicio 3 implementar una funcion que reciba una cadena y devuelva un map con la frecuencia de cada caracter

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function frecuenciaCaracteres(texto) {
    let mapa = new Map();

    for (let caracter of texto.toLowerCase()) {
        if (mapa.has(caracter)) {
            mapa.set(caracter, mapa.get(caracter) + 1);
        } else {
            mapa.set(caracter, 1);
        }
    }

    return mapa;
}

rl.question("Introduce un texto: ", (texto) => {
    let resultado = frecuenciaCaracteres(texto);
    console.log("Mapa de frecuencias:");
    console.log(resultado);
    rl.close();
});
