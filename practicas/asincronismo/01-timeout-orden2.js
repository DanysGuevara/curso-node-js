console.log('A') // <-esto se ejecuta de primero por que los console.log() son inmediantos.

setTimeout(() => { // <- agrega este setTimeout a la cola de macro-tareas en la fase de timers
  console.log('B')
  Promise.resolve().then(() => console.log('C'))
  setImmediate(() => console.log('D'))
}, 0)

setImmediate(() => console.log('E')) // <- agrega este setImmediate a la cola de macro-tareas en la fase de check

Promise.resolve().then(() => { // <- agrega este Promise a la cola de micro-tareas
  console.log('F')
  queueMicrotask(() => console.log('G'))
  setTimeout(() => console.log('H'), 0)
})

console.log('I') // <- esto se ejecuta de segundo por que los console.log() son inmediantos.

// Caso 1:
// orden de ejecución: A,I,F,G,B,C,H,E,D
// Explicacion del codigo
/*
* Primero se ejecuta el codigo sincrono el cual son los console.log("A") Y console.log("I")
* Luego se ejecutan las micro-tareas como:
* Promise.resolve().then(() => {
*   console.log("F");
*   queueMicrotask(() => console.log("G"));
*   setTimeout(() => console.log("H"), 0);
* });
* por lo que el orden de ejecucion seria el console.log("F")
* seguido de eso encola la micro-tarea de queueMicrotask(() => console.log("G"));
* y tambien encola el setTimeout(() => console.log("H"), 0); a la cola de macro-tareas recordamos que ya tenemos una macro-tarea encolada desde antes.
* por lo que ahora siguiendo siempre con el principio de que las micro-tareas se ejecutan antes
* tendremos la salida que seria console.log("G").
* Hora entra el event loop lo que hace que inicie ejecutando la primera macro-tarea que se encolo que seria
* setTimeout(() => {
*   console.log("B");
*   Promise.resolve().then(() => console.log("C"));
*   setImmediate(() => console.log("D"));
* }, 0);
* esto se ejecuta y produce la salida "B"
* Luego se encola la micro-tarea de Promise.resolve().then(() => console.log("C"));
* y el setImmediate(() => console.log("D")); a la cola de macro-tareas.
* como hemos dicho se debe ejecutar todas las micro-tareas por lo que tenemos la ejecucion de console.log("C"),
* seguido de esto ya salimos de la fase de timers por que ejecutamos todas las micro-tareas,
* por lo que ahora llegara hasta la fase de check ejecuntando el primer setImmediate(() => console.log("E"));
* ya que este se encolo primero luego termina ese tick y resuelve el setImmediate(() => console.log("D"));
* que seria el ultimo que se encolo.
*/
