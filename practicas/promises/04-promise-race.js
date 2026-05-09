// Promise.race vs Promise.allSettled
// TODO: Implementa también Promise.any y observa diferencia cuando hay rechazos.

function tarea (nombre, tiempo, falla = false) {
  return new Promise((resolve, reject) => setTimeout(() => falla ? reject(new Error('Fallo ' + nombre)) : resolve(nombre), tiempo))
}

Promise.race([
  tarea('lento', 400),
  tarea('rapido', 100)
]).then(v => console.log('Race ganador:', v))

Promise.allSettled([
  tarea('ok1', 100),
  tarea('falla', 150, true),
  tarea('ok2', 50)
]).then(r => console.log('AllSettled:', r))
