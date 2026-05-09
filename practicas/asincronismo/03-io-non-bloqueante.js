// Objetivo: mostrar cómo una operación de I/O permite que el Event Loop atienda otras tareas.
// TODO:
//  1. Lee un archivo grande de forma asíncrona.
//  2. Mientras se lee, ejecuta un bucle pequeño y logs para ver intercalado.
//  3. Prueba con readFile y luego con streams (fs.createReadStream).

const fs = require('fs')
const path = require('path')

const file = path.join(__dirname, '..', '..', 'clase-4', 'movies.json')

console.log('Inicio lectura async')
setTimeout(() => {
  console.log('Timeout ejecutado')
}, 0)
fs.readFile(file, 'utf8', (err, data) => {
  if (err) return console.error('Error lectura:', err.message)
  console.log('Lectura completa. Size:', data.length)
})

for (let i = 0; i < 5; i++) {
  console.log('Trabajando mientras tanto...', i)
}
console.log('Fin script principal')
