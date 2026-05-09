// Objetivo: ilustrar la pirámide de la perdición (callback hell) antes de refactorizar a Promesas.
// TODO:
//  1. Encadena 3 operaciones asíncronas dependientes (por ejemplo leer 3 archivos secuencialmente).
//  2. Observa la indentación creciente.
//  3. Refactoriza luego usando Promesas / async-await (ver carpeta promises).

const fs = require('node:fs')
const path = require('node:path')

function leer (nombre, cb) {
  const p = path.join(__dirname, '..', '..', 'clase-4', nombre)
  fs.readFile(p, 'utf8', cb)
}
// refactorizado con Promesas
function leerPromesas (nombre) {
  const p = path.join(__dirname, '..', '..', 'clase-4', nombre)
  return fs.promises.readFile(p, 'utf8')
}

// // refactorizado con async/await
// async function leerAsync(nombre) {
//   const p = path.join(__dirname, '..', '..', 'clase-4', nombre);
//   return fs.promises.readFile(p, 'utf8');
// }
// (async () => {
//     try {
//         let movies1 = await leerAsync('movies.json');
//         console.log('Archivo 1 length', movies1.length);
//         let movies2 = await leerAsync('movies.json');
//         console.log('Archivo 2 length', movies2.length);
//         let movies3 = await leerAsync('movies.json');
//         console.log('Archivo 3 length', movies3.length);
//     } catch (err) {
//         console.error('Error', err);
//     }
// })();

// leer('movies.json', (err, data1) => {
//   if (err) return console.error('Error 1');
//   console.log('Archivo 1 length', data1.length);
//   });

// leer('movies.json', (err, data2) => {
//     if (err) return console.error('Error 2');
//     console.log('Archivo 2 length', data2.length);
// });
// leer('movies.json', (err, data3) => {
//       if (err) return console.error('Error 3');
//       console.log('Archivo 3 length', data3.length);
//       console.log('Fin callback hell');
// });
