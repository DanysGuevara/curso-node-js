// Encadenar promesas para transformar datos.
// TODO: Añade un .catch intermedio y observa que pasa si relanzas (throw) el error.

const doble = x => Promise.resolve(x * 2)
const masUno = x => Promise.resolve(x + 1)

Promise.resolve(5)
  .then(doble)
  .then(masUno)
  .then(doble)
  .then(resultado => console.log('Resultado final:', resultado))
  .catch(err => console.error('Error:', err))
