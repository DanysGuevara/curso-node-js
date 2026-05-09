console.log('A. Inicio del Reto 2')

const miPromesa = new Promise((resolve, reject) => {
  console.log('B. Ejecutor de la promesa (código síncrono)')

  setTimeout(() => {
    console.log('C. Dentro del timer, resolviendo la promesa...')
    resolve('¡Promesa finalmente resuelta!')
  }, 1000) // Se resolverá después de 1 segundo
})

setTimeout(() => {
  console.log('D. Timer de 500ms terminado')
}, 500)

miPromesa.then(resultado => {
  console.log(`E. Then de la promesa ejecutado: ${resultado}`)
})

console.log('F. Fin del Reto 2')

// Razonamineto
/*
* Como sabemos primero se ejecuta el código síncrono por lo que en la salida tenemos:
* A. Inicio del Reto 2
* Luego sabemos que el contructor de la Promise es síncrono, por lo que va a ejecutar
* B. Ejecutor de la promesa (código síncrono)
* ahora dentro de la promise tenemos una macro-tarea la cual es el setTimeout que se ejecutara pasado 1s este como sabemos
* lo encola en la stack de macro-tareas en la fase de timers
* por lo que al código, sigue ahora nos encontramos con otro setTimeout este se ejecutara en medio segundo, y tambien lo encola
* a la stack de macro-tareas en la fase de timers sigue y tenemos el .then de la promesa pero como la promesa
* aun no se resuelve por que el metodo resolve esta dentro del primer setTimeout sigue por lo que no se ejecuta
* ahora ejecuta el console.log('F. Fin del Reto 2');
* que sucede ahora por orden de insersion el event loop va a ejecutar las primeras macro-taraes en su respectiva fase
* asi que ejecuta el primer setTimeout el de 1s pero este tiene ese retraso por lo que entiendo el ejecuta la siguiente
* macro-tareas de la fase de timers por lo que el segundo setTimeout tiene menos tiempo se ejecuta primero.
* mostrando asi D. Timer de 500ms terminado, para este punto ya de debe ejecutar el callback del primer
* setTimeout lo que imprime C. Dentro del timer, resolviendo la promesa... y ahora si que la promesa se resuelve
* mostrando asi E. Then de la promesa ejecutado: ¡Promesa finalmente resuelta!
*/
