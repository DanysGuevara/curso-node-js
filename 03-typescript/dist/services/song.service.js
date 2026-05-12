'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.findSongById = void 0
const songs_1 = require('../data/songs')
const findSongById = (id) => {
  return songs_1.songs.find(song => song.id === id)
}
exports.findSongById = findSongById
// # sourceMappingURL=song.service.js.map
