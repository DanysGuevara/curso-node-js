import { makePersonBuilder } from'./js-foundation/05-factory'
import { getAge, getUUID } from './plugins'
import { buildLogger } from './plugins/logger.plugin'
import { getPokemonById } from './js-foundation/06-promises'

const logger = buildLogger('app.js')

const buildPerson = makePersonBuilder({getAge, getUUID})

const obj = { name: 'Danys', birthdate: '2001-12-24' }
const danys = buildPerson(obj)
//console.log(danys)

// ! Forma de solucion 1: devuelve una promesa.
//getPokemonById(25).then((name)=> console.log(name))

// ! Forma de solucion 2: usando callbacks
// function pokemonCallback(error, name) {
//     if (error) {
//         console.log(error)
//         return
//     }
//     console.log(name)
// }
// getPokemonById(25, pokemonCallback)

getPokemonById(25)
  .then((name) => console.log(name))
  .catch((error) => logger.error(error.message))
  .finally(() => logger.log('el pokemon ha sido atrapado'))