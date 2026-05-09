// Encadenar 3 tareas con manejo de errores en cada nivel.
// TODO: Refactoriza para evitar duplicar if (err) ... usando una función helper.

function tarea (n, cb) {
  setTimeout(() => {
    if (Math.random() < 0.2) return cb(new Error('Error en tarea ' + n))
    cb(null, n + 1)
  }, 200)
}

tarea(0, function paso1 (err, r1) {
  errorHelper('Fallo paso1', err)
  tarea(r1, function paso2 (err, r2) {
    errorHelper('Fallo paso2', err)
    tarea(r2, function paso3 (err, r3) {
      errorHelper('Fallo paso3', err)
      console.log('Resultado final:', r3)
    })
  })
})

function errorHelper (message, error) {
  if (!error) return
  console.error(message, error.message)
}
