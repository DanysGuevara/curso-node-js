// const { makePersonBuilder } = require('./js-foundation/05-factory')
// const { getAge, getUUID } = require('./plugins')

// const buildPerson = makePersonBuilder({getAge,getUUID})

// const obj = { name: 'Danys', birthdate: '2001-12-24' }
// const danys = buildPerson(obj)
// console.log(danys)

const getPokemonById = require('./js-foundation/06-promises')

// ! Forma de solucion 1: devuelve una promesa.
// getPokemonById(25).then((name)=> console.log(name))

// ! Forma de solucion 2: usando callbacks
// function pokemonCallback(error, name) {
//     if (error) {
//         console.log(error)
//         return
//     }
//     console.log(name)
// }
// getPokemonById(25, pokemonCallback)

getPokemonById(25).then((name) => console.log(name))
