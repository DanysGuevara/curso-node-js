// ! Forma de solucion 1: devuelve una promesa.
// const getPokemonById = ( id ) => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`
//     return fetch(url).then((response)=>{
//         return response.json()
//     }).then((pokemon)=>{
//         return pokemon.name
//     })
// }

// ! Forma de solucion 2: usando callbacks
// const getPokemonById = ( id, callback ) => {
//     const url = `https://pokeapi.co/api/v2/pokemon/${id}`
//     fetch(url)
//     .then((response)=>{
//         response.json().then((pokemon)=>{
//             callback( null , pokemon.name )
//         })
//     })
// }

// ! Forma de solucion 3: patron adaptador
const { http } = require('../plugins')

const getPokemonById = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`
  const pokemon = await http.get(url)
  return pokemon.name
}

module.exports = getPokemonById
