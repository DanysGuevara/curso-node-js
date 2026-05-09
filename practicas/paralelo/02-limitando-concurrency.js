// Implementar un ejecutor con límite de concurrencia (similar a p-limit).
// TODO:
//  1. Implementa limit(n, fn) que devuelve una función envoltura.
//  2. Asegura que nunca haya más de N promesas corriendo simultáneamente.
//  3. Prueba con 10 tareas que tardan tiempos distintos.

function limit (concurrency) {
  let active = 0
  const queue = []
  function next () {
    if (active >= concurrency) return
    const item = queue.shift()
    if (!item) return
    active++
    item.fn().then(item.resolve, item.reject).finally(() => {
      active--
      next()
    })
  }
  return fn => {
    return new Promise((resolve, reject) => {
      queue.push({ fn, resolve, reject })
      next()
    })
  }
}

const rndTask = (id) => () => new Promise(resolve => {
  const t = 200 + Math.random() * 400
  setTimeout(() => {
    console.log('Fin tarea', id, 'en', Math.round(t), 'ms')
    resolve(id)
  }, t)
})

const limiter = limit(3) // máximo 3 a la vez

Promise.all(Array.from({ length: 10 }, (_, i) => limiter(rndTask(i + 1))))
  .then(r => console.log('Todas completadas:', r))
