// Crear y resolver una promesa manualmente.
// TODO: Cambia para que a veces rechace y observa el manejo del catch.

function operacion (valor) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) return reject(new Error('Fallo'))
      resolve(valor * 3)
    }, 300)
  })
}

operacion(4)
  .then(r => console.log('Resultado:', r))
  .catch(e => console.error('Error:', e.message))
  .finally(() => console.log('Fin (finally)'))
