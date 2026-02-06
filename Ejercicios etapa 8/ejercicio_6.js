// ejercicio 6 implementar el algoritmo bubble sort y medir el tiempo con 100000 elementos"

function bubbleSort(array) {
    let n = array.length;
    let cambiado = true;

    while (cambiado) {
        cambiado = false;
        for (let i = 0; i < n - 1; i++) {
            if (array[i] > array[i + 1]) {
                let aux = array[i];
                array[i] = array[i + 1];
                array[i + 1] = aux;
                cambiado = true;
            }
        }
        n--;
    }
}

let array = [];

for (let i = 0; i < 100000; i++) {
    array.push(Math.floor(Math.random() * 100000));
}

let inicio = Date.now();
bubbleSort(array);
let fin = Date.now();

console.log("El algoritmo bubble sort ha tardado", (fin - inicio) / 1000, "segundos en ordenar 100000 elementos.");
