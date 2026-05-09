// Leer varios archivos en paralelo y medir tiempo vs serie.
const fs = require('fs/promises')
const path = require('path')

const files = [
  path.join(__dirname, '..', '..', 'clase-4', 'movies.json'),
  path.join(__dirname, '..', '..', 'clase-3', 'movies.json'),
  path.join(__dirname, '..', '..', 'clase-4', 'movies.json')
]

async function serie () {
  console.time('serie')
  let total = 0
  for (const f of files) {
    const data = await fs.readFile(f, 'utf8')
    total += data.length
  }
  console.timeEnd('serie')
  return total
}

async function paralelo () {
  console.time('paralelo')
  const contenidos = await Promise.all(files.map(f => fs.readFile(f, 'utf8')))
  const total = contenidos.reduce((acc, d) => acc + d.length, 0)
  console.timeEnd('paralelo')
  return total
}

(async () => {
  const t1 = await serie()
  const t2 = await paralelo()
  console.log('Total serie:', t1, 'Total paralelo:', t2)
})()
