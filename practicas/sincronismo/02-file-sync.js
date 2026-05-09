// Objetivo: comparar lectura síncrona vs asíncrona.
// TODO:
//  1. Crea (si no existe) un archivo grande (puedes duplicar movies.json varias veces) para notar la diferencia.
//  2. Ejecuta este script y observa el orden de logs.
//  3. Convierte la parte síncrona a asíncrona y mide tiempo.

const fs = require('fs')
const path = require('path')

console.log('Antes de leer (SYNC)')
const filePath = path.join(__dirname, '..', '..', 'clase-1', 'archivo.txt')
try {
  const contenido = fs.readFileSync(filePath, 'utf8')
  console.log('Longitud contenido:', contenido.length)
} catch (err) {
  console.error('Error leyendo:', err.message)
}
console.log('Después de leer (SYNC)')

console.log('--- AHORA VERSIÓN ASYNC (para comparar) ---')
console.log('Antes de leer (ASYNC)')
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) return console.error('Error leyendo async:', err.message)
  console.log('Longitud contenido (async):', data.length)
})
console.log('Después de disparar readFile (ASYNC)')
