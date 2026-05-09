// Implementa una función asíncrona simulada con setTimeout que usa callback (err, data)
// TODO:
//  1. Simula un 30% de probabilidad de error.
//  2. Invoca la función varias veces.

function tarea (valor, cb) {
  const delay = Math.random() * 500
  setTimeout(() => {
    if (Math.random() < 0.3) return cb(new Error('Fallo aleatorio'))
    cb(null, valor * 2)
  }, delay)
}

tarea(5, (err, res) => {
  if (err) return console.error('Error:', err.message)
  console.log('Resultado:', res)
})

tarea(5, (err, res) => {
  if (err) return console.error('Error:', err.message)
  console.log('Resultado:', res)
})

tarea(5, (err, res) => {
  if (err) return console.error('Error:', err.message)
  console.log('Resultado:', res)
})
