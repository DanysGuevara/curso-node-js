// DESAFÍO: Predice el orden exacto de salida de este código
// Tiempo límite: 10 minutos
// Nivel: Senior JavaScript Developer

console.log('1: Inicio')

setTimeout(() => console.log('2: setTimeout 0ms'), 0)

Promise.resolve().then(() => {
  console.log('3: Promise.resolve().then()')

  setTimeout(() => console.log('4: setTimeout dentro de promise'), 0)

  return new Promise(resolve => {
    console.log('5: Executor de nueva Promise')
    resolve()
  })
}).then(() => {
  console.log('6: Segunda .then()')
})

async function asyncFunction () {
  console.log('7: Inicio de asyncFunction')

  await new Promise(resolve => {
    console.log('8: Executor de Promise en async')
    setTimeout(() => {
      console.log('9: setTimeout en Promise async')
      resolve()
    }, 0)
  })

  console.log('10: Después del await')
}

asyncFunction()

queueMicrotask(() => {
  console.log('11: queueMicrotask')
})

process.nextTick(() => {
  console.log('12: process.nextTick')
})

setImmediate(() => {
  console.log('13: setImmediate')
})

Promise.resolve().then(() => {
  console.log('14: Segunda Promise.resolve()')
}).then(() => {
  console.log('15: Tercera Promise.resolve()')
})

console.log('16: Fin del script principal')

/*
PREGUNTAS ADICIONALES:

1. ¿Qué sucedería si cambiáramos setTimeout(0) por setTimeout(1)?
    Entiendo que te refieres a todos no a unos en especifico en ese caso no cambia el orden de ejecucion,
    aun que puede cambiar ligeramente el tiempo de ejecución. debido a que casi siempre se tardan un poco mas del tiempo
    establecido.
2. ¿Cómo cambiaría el orden si estuviéramos en un navegador vs Node.js?
    No se, pero creo que seria el mismo en realidad solo he provado en Node.js
3. ¿Qué pasaría si agregáramos un Promise.reject() sin .catch()?
    Creo que se detiene la ejecución
4. Explica por qué process.nextTick tiene mayor prioridad que Promise.resolve().then()
    process.nextTick tiene mas prioridad por que la coloca en otra cola llamada nextTick esta tiene prioridad
    sobre otras colas de eventos. antes de iniciar un tick o pasar a otra fase.
5. ¿Cómo se comportaría este código si lo envolviéramos en un setImmediate()?

RESPUESTA ESPERADA (escríbela antes de ejecutar):
Orden : 1,7,8,16,12,3,5,11,14,15,6,2,9,10,4,13
Justifica cada posición explicando en qué fase del event loop se ejecuta cada callback.
Primero se ejecuta todo el codigo sincrono el console.log('1: Inicio'); el script se sigue ejecutando,
encolando las micro-tareas y las macro-tareas en sus respectivas colas.
por lo que primero encola la macro-tarea de setTimeout(() => console.log('2: setTimeout 0ms'), 0);
en la fase de timers luego encola la primer micro-tarea.
Promise.resolve().then(() => {
  console.log('3: Promise.resolve().then()');

  setTimeout(() => console.log('4: setTimeout dentro de promise'), 0);

  return new Promise(resolve => {
    console.log('5: Executor de nueva Promise');
    resolve();
  });
}).then(() => {
  console.log('6: Segunda .then()');
});
luego se crea asyncFunction seguido de su creacion se manda a llamar por lo que el flujo es entrar en la
funcion asyncFunction ejecutando console.log('7: Inicio de asyncFunction'); espera el retorno de
un contructor de promise este tiene la peculiaridad que su callback es sincrono.
asi que ejecuta console.log('8: Executor de Promise en async'); luego encola la macro-tarea
setTimeout(() => {
      console.log('9: setTimeout en Promise async');
      resolve();
    }, 0);
salimos de la funcion ejecuntado lo que resta del codigo encolando la micro-tarea
queueMicrotask(() => {
  console.log('11: queueMicrotask');
});
seguido de la micro-tarea con priorida mas alta
process.nextTick(() => {
  console.log('12: process.nextTick');
});
encola la macro-tarea
setImmediate(() => {
  console.log('13: setImmediate');
});
en la fase de check del event loop sigue ejecutando el codigo encolando otra micro-tarea
Promise.resolve().then(() => {
  console.log('14: Segunda Promise.resolve()');
}).then(() => {
  console.log('15: Tercera Promise.resolve()');
});
por ultimo ejecuta el console.log('16: Fin del script principal'); por lo que en el script principal
obtenemos de salida 1,7,8,16.
Inicia el flujo de micro-tareas.
se resuelve primero la micro-tarea con prioridad mayor process.nextTick esto nos muestra
el console.log('12: process.nextTick'); ahora seguimos con las demas micro-tareas segun orden de insersion
FIFO, mostrando el console.log('3: Promise.resolve().then()'); luego dentro de esta se encola una nueva
macro-tarea en la fase de timers la cual es: setTimeout(() => console.log('4: setTimeout dentro de promise'), 0);
dentro de esta tenemos una retorno de un contructor de promise y como sabemos que su callback es sincrono
se muestra console.log('5: Executor de nueva Promise'); y se resuelve. por lo que el .then es otra micro-tarea
la cual se encola para resolver luego cuando sea su turno.
la siguiente micro-tarea es queueMicrotask lo que nos muestra console.log('11: queueMicrotask'); luego sigue,
Promise.resolve().then(() => {
  console.log('14: Segunda Promise.resolve()');
}).then(() => {
  console.log('15: Tercera Promise.resolve()');
});
lo que muestra console.log('14: Segunda Promise.resolve()'); luego resuelve console.log('15: Tercera Promise.resolve()');
por que pasa esto por que son dos micro-tareas enlazadas es decir que cuando se encola la primera esta se resuelve
encolando el otro .then ahora sigue buscando mas micro-tareas para resolver y aun tiene la micro-tarea
enlaza de la primera promise asi que resolve mostrando console.log('6: Segunda .then()');.
en este punto termina las micro-tareas pendientes por lo que ejecuta las macro-tareas siempre en orden FIFO,
asi que resuelve setTimeout(() => console.log('2: setTimeout 0ms'), 0);
luego la segunda la cual seria el setTimeout dentro de la promise de la funcion asyncFunction
ahora que sucede como sabemos en async / await el codigo no se sigue ejecutando hasta que el await se resuelve
por lo que y como el resolve() esta dentro de esta macro-tarea una vez que se ejecute el setTimeout se resolvera la promesa
mostrando console.log('9: setTimeout en Promise async'); y sigue con el codigo dentro de la asyncFunction
mostrando console.log('10: Después del await'); por lo que sigue buscando en las macro-tareas
ejecutando console.log('4: setTimeout dentro de promise') ahora el event loop necesita verificar que ya no existen
micro-tareas o macro-tareas en cualquier fase que este para poder pasar a la siguiente en este caso ya no hay
mas macro-tareas en la fase de timers por lo que pasa de fase en fase hasta llegar a la fase de check donde ejecuta
setImmediate(() => {
  console.log('13: setImmediate');
});
mostrando console.log('13: setImmediate');
*/
