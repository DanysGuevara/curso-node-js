// Ejecutar varias promesas en paralelo y esperar todas.
// TODO: Cambia uno de los tiempos para ver orden real de finalización vs resolución conjunta.

function tarea (nombre, tiempo) {
  return new Promise(resolve => setTimeout(() => resolve(nombre), tiempo))
}

const p1 = tarea('A', 500)
const p2 = tarea('B', 200)
const p3 = tarea('C', 300)

console.time('all')
Promise.all([p1, p2, p3])
  .then(val => {
    console.timeEnd('all')
    console.log('Valores:', val)
  })
