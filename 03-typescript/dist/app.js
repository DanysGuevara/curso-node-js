'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
const song_service_1 = require('./services/song.service')
const song = (0, song_service_1.findSongById)(1)
console.log(song?.title ?? 'Song not found')
// # sourceMappingURL=app.js.map
