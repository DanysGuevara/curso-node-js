// Convertir un callback estilo Node a promesa.
// TODO: Implementa manualmente promisify(fn) y úsalo con setTimeout o fs.readFile.

const fs = require('fs')
const path = require('path')

function promisify (fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) return reject(err)
        resolve(result)
      })
    })
  }
}

const readFileP = promisify(fs.readFile)
const file = path.join(__dirname, '..', '..', 'clase-4', 'movies.json')

readFileP(file, 'utf8')
  .then(data => console.log('Tamaño archivo:', data.length))
  .catch(err => console.error('Error:', err.message))
