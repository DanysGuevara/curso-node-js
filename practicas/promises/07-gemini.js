console.log('Inicio del Reto 1')

new Promise((resolve, reject) => {
  console.log('1. Promesa creada')
  // Prueba 1: Comienza con este resolve
  resolve(20)

  // Prueba 2: Luego comenta el resolve y descomenta este reject
  // reject('Error inicial');
})
  .then(valor => {
    console.log('2. Primer then, valor recibido:', valor)

    // Prueba 3: Para la segunda vuelta, descomenta esta línea para forzar un error aquí
    if (valor === 20) throw new Error('Error forzado en el primer then')

    return valor * 2
  })
  .catch(error => {
    console.log('3. Catch ejecutado:', error.message || error)
    // ¿Qué pasa si el catch devuelve un valor en lugar de lanzar otro error?
    return 'Recuperado del error'
  })
  .then(valor => {
    console.log('4. Segundo then, valor recibido:', valor)
    return `Fin del proceso: ${valor}`
  })
  .then(resultadoFinal => {
    console.log(resultadoFinal)
  })

console.log('Fin del Reto 1')

// Razonamineto:
/*
* caso 1: Salida generada:
* console.log('Inicio del Reto 1');
* console.log('1. Promesa creada');
* console.log('Fin del Reto 1');
* console.log('2. Primer then, valor recibido:', valor);
* console.log('4. Segundo then, valor recibido:', valor);
* console.log(resultadoFinal);
* Entiendo que las promesas son micro-tareas pero hay algo en esta primera parte que no entiendo
* Al ejecutar el script principal entiendo que se ejecuta el codigo sincrono los console.log
* de forma secuencial, pero las promesas se ejecutan de forma asincrona, por lo que los console.log
* dentro de los then se ejecutan en el siguiente ciclo del event loop.
* ahora como es posible que se ejecuta antes el console.log('1. Promesa creada'); que console.log('Fin del Reto 1');
*/

// Razonamineto:
/*
* Salida esperada:
* caso 2: Salida generada:
* console.log('Inicio del Reto 1');
* console.log('1. Promesa creada');
* console.log('Fin del Reto 1');
* console.log('3. Catch ejecutado:', error.message || error);
* console.log('4. Segundo then, valor recibido:', valor);
* console.log(resultadoFinal);
* Ahora puedo observar que los .then siempre se ejecutan pero por alguna razon el .then donde el se retorna el valor * 2 no se ejecuta
* me imagino que por que no puede multiplar un string * 2 pero los demas .then donde solo ve retornos de valores no tienen problemas.
*/

// Razonamineto:
/*
* Salida esperada:
* caso 3: Salida generada:
* console.log('Inicio del Reto 1');
* console.log('1. Promesa creada');
* console.log('Fin del Reto 1');
* console.log('2. Primer then, valor recibido:', valor);
* console.log('3. Catch ejecutado:', error.message || error);
* console.log('4. Segundo then, valor recibido:', valor);
* console.log(resultadoFinal);
* pasa el primer .then muestra correctamente el valor pero luego en el error forzado hace lo mismo
* que el caso 2 donde lo que hace es remplazar el valor por el retorno. o sobreescribirlo.
*/
