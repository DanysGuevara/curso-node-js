import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import fs from 'node:fs'
import csvParser from 'csv-parser'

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

const input = argv.input
const output = argv.output

if (!fs.existsSync(input)) {
  console.log(`El archivo ${input} no existe en la ruta especificada o no tienes permisos para acceder`)
  process.exit(1)
}

const results = []

function readStream () {
  try {
    const stream = fs.createReadStream(input, {
      encoding: 'utf-8'
    })
    stream.pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', () => {
        writeStream(results)
      })
  } catch (error) {
    console.log(`Error al leer el archivo ${input}`, error)
    process.exit(1)
  }
}

function writeStream (data) {
  try {
    const fileJson = fs.createWriteStream(output, {
      encoding: 'utf-8'
    })
    fileJson.write(JSON.stringify(data))
    fileJson.end()
    fileJson.on('finish', () => {
      console.log('Archivo escrito correctamente')
    })
    fileJson.on('error', (error) => {
      console.log(`Error al escribir el archivo: la ruta no es valida ${output}`, error)
      process.exit(1)
    })
  } catch (error) {
    console.log(`Error al escribir el archivo ${output}`, error)
    process.exit(1)
  }
}

readStream()
