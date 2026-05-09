const fs = require('fs')

console.log('Inicio')

// Microtareas de primer nivel
Promise.resolve().then(() => console.log('Promise 1'))
process.nextTick(() => console.log('Next Tick 1'))

// I/O Asíncrono
fs.readFile(__filename, () => {
  console.log('Callback de I/O')

  setImmediate(() => console.log('Immediate dentro de I/O'))
  setTimeout(() => console.log('Timer dentro de I/O'), 0)

  Promise.resolve().then(() => console.log('Promise dentro de I/O'))
  process.nextTick(() => console.log('Next Tick dentro de I/O'))
})

// Macrotarea de primer nivel
setTimeout(() => console.log('Timer 1'), 0)

console.log('Fin')
/*
Orden de ejecucion:
-Codigo sincrono
1-Inicio
2-Fin
-Micro-tareas
3-Next Tick 1
4-Promise 1
-Inicio de tick 1
5-Timer 1
6-Callback de I/O
7-Next Tick dentro de I/O
8-Promise dentro de I/O'
9-Immediate dentro de I/O
10-Timer dentro de I/O
*/

/*
* Mi razonamiento: aun no entiendo cuando se ejecuta el codigo I/O Asíncrono pero yo me base en el orden de las fases
* por lo que como siempre el codigo sincrono es decir los console.log('Inicio'); y console.log('Fin'); se ejecutan primero
* Luego deben ir las micro-tareas y como process.nextTick(() => console.log('Next Tick 1'));
* tiene prioridad sobre las promesas se ejecuta antes.
* Luego se debe ejecutar la siguiente micro-tarea Promise.resolve().then(() => console.log('Promise 1'));
* por lo que lo llegamos a la parte del codigo I/O Asíncrono como se que la fase de I/O es la fase 2 de Pending Callbacks
* esta se agrega a la cola de callbacks de I/O.
* luego sigue con la ejecucion llegando hasta setTimeout(() => console.log('Timer 1'), 0); esta es una macro-tarea
* por lo que lo agrega a su cola de macrotareas y su fase respectiva la cual es timers.
* ahora ya no hay mas micro-tareas por lo que ahora entra el event loop con la primera macrotarea de la primera fase timers.
* lo que ya tenemos una macrotarea lista para ejecutarse. que es setTimeout(() => console.log('Timer 1'), 0);
* esta se ejecunta antes porque es la primera macrotarea en la cola es decir que esta en el primer nivel.
* luego entreamos a la fase de I/O Asíncrono que es la fase 2 de Pending Callbacks.
* dentro de este usamos la misma jerarquia que usamos siempre.
* lo que se ejecuta primero el codigo sincrono console.log('Callback de I/O');
* luego las micro-tareas process.nextTick(() => console.log('Next Tick dentro de I/O')); por su mayor prioridad.
* luego se resuelve la siguiente micro-tarea Promise.resolve().then(() => console.log('Promise dentro de I/O'));
* y la regla de oro se cumple ya que setImmediate() y setTimeout() se ejecutan dentro de un callback por lo que
* se va a ejecutar primero setImmediate(() => console.log('Immediate dentro de I/O')); y luego setTimeout(() => console.log('Timer dentro de I/O'), 0);
* entiendo que esto pasa por que dentro del callback ya estamos en una fase superior a timers por lo que para poder ejecutarlo debemos hacer un nuevo tick
* ahora la cantidad de tick para son: 2 en total.
*/
