import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import fs from 'node:fs'
import fsp from 'node:fs/promises' // Importamos la versión de promesas de fs
import csvParser from 'csv-parser'

// --- Configuración de Yargs (igual que la tuya, es perfecta) ---
const argv = yargs(hideBin(process.argv))
  .option('input', {
    alias: 'i',
    describe: 'Input CSV file',
    type: 'string',
    demandOption: true
  })
  .option('output', {
    alias: 'o',
    describe: 'Output JSON file',
    type: 'string',
    demandOption: true
  })
  .parse()

// --- Función principal asíncrona ---
async function convertCsvToJson (inputPath, outputPath) {
  try {
    // 1. Verificamos que el archivo de entrada exista (podemos usar la versión de promesas)
    await fsp.access(inputPath)

    const results = []

    // 2. Creamos una promesa alrededor del stream de lectura
    const readPromise = new Promise((resolve, reject) => {
      fs.createReadStream(inputPath, { encoding: 'utf-8' })
        .pipe(csvParser())
        .on('data', (data) => results.push(data))
        .on('end', () => resolve(results)) // La promesa se resuelve cuando el stream termina
        .on('error', (error) => reject(error)) // La promesa se rechaza si hay un error
    })

    // 3. Esperamos a que la lectura del archivo termine
    console.log('Leyendo y procesando el archivo CSV...')
    const jsonData = await readPromise

    // 4. Escribimos el archivo JSON usando la versión de promesas (más simple)
    await fsp.writeFile(outputPath, JSON.stringify(jsonData, null, 2)) // El '2' formatea el JSON para que sea legible

    console.log(`✅ ¡Archivo convertido con éxito! Lo encontrarás en: ${outputPath}`)
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error(`Error: El archivo de entrada no se encontró en la ruta: ${inputPath}`)
    } else {
      console.error('Ocurrió un error durante la conversión:', error)
    }
    process.exit(1)
  }
}

// --- Ejecutamos la función ---
convertCsvToJson(argv.input, argv.output)
