// Objetivo: usar setInterval y limpiarlo.
// TODO:
//  1. Haz que el intervalo se ejecute cada 500ms.
//  2. Tras ~3 segundos cancélalo.
//  3. Explica por qué es importante clearInterval.

let count = 0
const id = setInterval(() => {
  count++
  console.log('Tick', count)
  if (count === 3) {
    clearInterval(id)
    console.log('Interval limpiado')
  }
}, 1000)

// clearInterval es importante por que es la manera en la debemos cancelar un acción reiterativa usando.
// intervalID almacenamos el identificador que deseas cancelar.
