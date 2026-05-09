// Importamos el paquete que instalamos
// CommonJS
const cowsay = require('cowsay')

// Una lista de consejos de programación
const consejos = [
  'No repitas tu código (DRY).',
  'Haz que tu código sea legible, no solo funcional.',
  'Siempre prueba tu código antes de entregarlo.',
  'Aprende a usar el control de versiones (Git + GitHub) desde el día uno.',
  'No tengas miedo de pedir ayuda o buscar en Google.',
  'Divide los problemas grandes en problemas más pequeños.',
  'No dudes en preguntar por ayuda si lo necesitas.',
  'Mantente actualizado con las últimas tendencias y tecnologías.',
  'Siempre resuelve el problema más simple antes de resolver el problema más complejo.'
]

// Obtenemos un índice aleatorio del array
const indiceAleatorio = Math.floor(Math.random() * consejos.length)
const consejoDelDia = consejos[indiceAleatorio]

// Usamos cowsay para mostrar el consejo de forma divertida
console.log(
  cowsay.say({
    text: consejoDelDia,
    e: 'oO', // 'e' define la apariencia de los ojos
    T: 'U ' // 'T' define la apariencia de la lengua
  })
)
