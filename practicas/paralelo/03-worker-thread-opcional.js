// (Opcional) Uso básico de Worker Threads para CPU-bound.
// Requiere Node >= 12.
// Ejecuta: node 03-worker-thread-opcional.js

const { Worker, isMainThread, parentPort, workerData } = require('worker_threads')

function heavy (n) { // cálculo intensivo
  let acc = 0
  for (let i = 0; i < n; i++) acc += Math.sqrt(i * i + 1) % 3
  return acc
}

if (isMainThread) {
  console.time('workers')
  const nums = [30e6, 30e6]
  const promises = nums.map(n => new Promise((resolve, reject) => {
    const w = new Worker(__filename, { workerData: n })
    w.on('message', resolve)
    w.on('error', reject)
  }))
  Promise.all(promises).then(r => {
    console.timeEnd('workers')
    console.log('Resultados:', r)
  })
} else {
  const r = heavy(workerData)
  parentPort.postMessage(r)
}
