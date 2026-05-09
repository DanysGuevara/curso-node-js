// Objetivo: observar cómo un bucle pesado bloquea el Event Loop.
// TODO:
//  1. Ejecuta este archivo.
//  2. Mide el tiempo real de bloqueo.
//  3. Abre otra terminal y trata de ejecutar otro script mientras corre (verás que Node no acepta nuevas tareas dentro del mismo proceso hasta terminar).

console.log('Inicio')
const start = Date.now()

// Simula trabajo CPU-bound.
let total = 0
for (let i = 0; i < 1e8; i++) { // Ajusta 1e8 si tu máquina es lenta.
  total += i
}

const ms = Date.now() - start
console.log('Resultado total:', total)
console.log('Tiempo bloqueado (ms):', ms)
console.log('Fin')
