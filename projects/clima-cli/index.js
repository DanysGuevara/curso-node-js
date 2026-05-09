import 'dotenv/config'
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import axios from 'axios'
import pc from 'picocolors'
import process from 'process'

const API_KEY = process.env.API_KEY_OPENWEATHER
if (!API_KEY) {
  console.log(
    pc.red('Error: La API Key no está configurada. Revisa tu archivo .env')
  )
  process.exit(1)
}

const argv = yargs(hideBin(process.argv))
  .option('city', {
    alias: 'c',
    type: 'string',
    description: 'Nombre de la ciudad para obtener el clima',
    demandOption: true
  })
  .parse()
const CITY = argv.city

async function getClima (CITY) {
  try {
    console.log(pc.green('😊Obteniendo el clima...'))
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=es`
    )
    return response.data
  } catch (error) {
    console.log(pc.red('Error al obtener el clima', error.message))
    process.exit(1)
  }
}

const data = await getClima(CITY)
const { name, weather, main } = data

console.log(pc.yellow('\n--- Reporte del Clima ---'))
console.log(`📍 Ciudad: \t${pc.green(name)}`)
console.log(`🌡️ Temperatura: \t${pc.green(main.temp + '°C')}`)
console.log(`🤚 Sensación: \t${pc.green(main.feels_like + '°C')}`)
console.log(`💧 Humedad: \t${pc.green(main.humidity + '%')}`)
console.log(`✍️ Condiciones: \t${pc.green(weather[0].description)}`)
console.log(pc.yellow('-------------------------\n'))
