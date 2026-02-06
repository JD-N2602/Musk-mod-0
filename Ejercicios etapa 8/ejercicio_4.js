// ejercicio 4 escribir una funcion que verifique si dos cadenas son anagramas usando un map

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function esAnagrama(palabra1, palabra2) {
    if (palabra1.length !== palabra2.length) {
        return false;
    }

    let mapa = new Map();

    for (let letra of palabra1) {
        mapa.set(letra, (mapa.get(letra) || 0) + 1);
    }

    for (let letra of palabra2) {
        if (!mapa.has(letra) || mapa.get(letra) === 0) {
            return false;
        }
        mapa.set(letra, mapa.get(letra) - 1);
    }

    return true;
}

rl.question("Introduce una palabra: ", (p1) => {
    rl.question("Introduce otra palabra: ", (p2) => {
        if (esAnagrama(p1.toLowerCase(), p2.toLowerCase())) {
            console.log("Las palabras son anagramas.");
        } else {
            console.log("Las palabras no son anagramas.");
        }
        rl.close();
    });
});
