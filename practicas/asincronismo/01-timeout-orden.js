// Objetivo: entender el orden de ejecución con setTimeout 0.
// Pregunta: ¿Por qué 'B' se imprime antes que 'C' aunque el timeout sea 0 ms?

console.log('A: inicio script') // <- esto se ejecuta primero
setTimeout(() => console.log('C: callback timeout 0'), 0) // <- esto se ejecuta quinto
console.log('B: fin síncrono') // <- esto se ejecuta segundo
// TODO: Añade un setImmediate y un Promise.resolve().then(...) y observa el orden.
setImmediate(() => console.log('D: callback setImmediate')) // <- esto se ejecuta cuarto
Promise.resolve().then(() => console.log('E: callback Promise.resolve()')) // <- esto se ejecuta tercero

/*
* Observaciones:
* 1- aun que agregue setImmediate y Promise.resolve().then(...) siempre se ejecuta de ultimo setTimeout
* 2- setImmediate se ejecuta antes que setTimeout por que setImmediate se ejecuta en el siguiente ciclo de eventos luego de las entradas y las salidas.
* 3- Promise.resolve().then(...) se ejecuta antes del setImmediate por que es una micro-tarea. es decir que tiene prioridad.
* 4- setTimeout aun que tenga un retraso de 0ms siempre se ejecuta de ultimo debido que su deber es ejecutarse luego del ciclo de eventos.
*/
