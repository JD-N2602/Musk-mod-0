// ejercicio 7 implementar el algoritmo quicksort y medir el tiempo con 100000 elementos

function quicksort(array) {
    if (array.length <= 1) {
        return array;
    }

    let pivoteIndex = Math.floor(array.length / 2);
    let pivote = array[pivoteIndex];
    let izquierda = [];
    let derecha = [];

    for (let i = 0; i < array.length; i++) {
        if (i === pivoteIndex) {
            continue;
        }

        if (array[i] < pivote) {
            izquierda.push(array[i]);
        } else {
            derecha.push(array[i]);
        }
    }

    return quicksort(izquierda).concat(pivote, quicksort(derecha));
}

let array = [];

for (let i = 0; i < 100000; i++) {
    array.push(Math.floor(Math.random() * 100000));
}

let inicio = Date.now();
array = quicksort(array);
let fin = Date.now();

console.log("El algoritmo quicksort ha tardado", (fin - inicio) / 1000, "segundos en ordenar 100000 elementos.");
