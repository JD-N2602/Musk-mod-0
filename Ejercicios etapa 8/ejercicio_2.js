//ejercicio 2 implementar una funcion que reciba dos arrays y devuelva los elementos del primero que no estan en el segundo

function diferenciaArrays(array1, array2) {
    let resultado = [];

    for (let i = 0; i < array1.length; i++) {
        let esta = false;

        for (let j = 0; j < array2.length; j++) {
            if (array1[i] === array2[j]) {
                esta = true;
                break;
            }
        }

        if (!esta) {
            resultado.push(array1[i]);
        }
    }

    return resultado;
}

function generarArrayAleatorio(cantidad, max) {
    let array = [];

    for (let i = 0; i < cantidad; i++) {
        let numero = Math.floor(Math.random() * max) + 1;
        array.push(numero);
    }

    return array;
}

let array1 = generarArrayAleatorio(5, 10);
let array2 = generarArrayAleatorio(3, 10);

console.log("Array 1:", array1);
console.log("Array 2:", array2);
console.log("La diferencia de ambos conjuntos es", diferenciaArrays(array1, array2));
