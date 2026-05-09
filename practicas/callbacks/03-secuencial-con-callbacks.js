// Ejecutar una lista de funciones asíncronas en serie (pattern waterfall básico).
// TODO:
//  1. Implementa runSeries(tasks, finalCallback)
//  2. Cada task recibe (cb) y llama cb(err, result)
//  3. Acumula resultados en un array.
//  4. Prueba provocando errores.

function runSeries (tasks, done) {
  const results = []
  let i = 0
  function next () {
    if (i === tasks.length) return done(null, results)
    const task = tasks[i++]
    task((err, res) => {
      if (err) return done(err, results)
      results.push(res)
      next()
    })
  }
  next()
}

// Ejemplo de uso
const tasks = [
  cb => setTimeout(() => cb(null, 'A'), 100),
  cb => setTimeout(() => cb(null, 'B'), 50),
  cb => setTimeout(() => cb(null, 'C'), 10)
]

runSeries(tasks, (err, resultados) => {
  if (err) return console.error('Error en serie:', err.message)
  console.log('Resultados serie:', resultados)
})
