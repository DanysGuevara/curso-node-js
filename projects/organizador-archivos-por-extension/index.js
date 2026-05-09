import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import fs from 'node:fs/promises'
import path from 'node:path'

const argv = yargs(hideBin(process.argv))
  .option('source', {
    alias: 's',
    describe: 'Source directory',
    type: 'string',
    demandOption: true
  })
  .parse()

async function organizerExtension (dir) {
  let allEntries
  try {
    allEntries = await fs.readdir(dir)
  } catch (error) {
    console.error('Error al leer el directorio:', error)
    process.exit(1)
  }

  // --- Parte Asíncrona Mejorada ---
  const fileChecks = allEntries.map(async (entry) => {
    const fullPath = path.join(dir, entry)
    try {
      const stats = await fs.stat(fullPath)
      return { name: entry, isFile: stats.isFile() }
    } catch {
      return { name: entry, isFile: false }
    }
  })

  const stats = await Promise.all(fileChecks)
  const onlyFiles = stats.filter(s => s.isFile).map(s => s.name)
  // --- Fin de la mejora ---

  const filesByExtension = onlyFiles.reduce((acc, file) => {
    const extension = path.extname(file).slice(1) || 'sin_extension' // Maneja archivos sin extensión
    if (!acc[extension]) {
      acc[extension] = []
    }
    acc[extension].push(file)
    return acc
  }, {})

  for (const [extension, filesToMove] of Object.entries(filesByExtension)) {
    const folderPath = path.join(dir, extension)
    try {
      await fs.mkdir(folderPath, { recursive: true })
      for (const file of filesToMove) {
        const oldPath = path.join(dir, file)
        const newPath = path.join(folderPath, file)
        console.log(`Moviendo '${file}' a la carpeta '${extension}'`)
        await fs.rename(oldPath, newPath)
      }
    } catch (error) {
      console.error(`Error al procesar la extensión '${extension}':`, error)
    }
  }
  console.log('\n¡Organización completada!')
}

organizerExtension(argv.source)
