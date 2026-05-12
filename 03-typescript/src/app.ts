import { findSongById } from "./services/song.service";

const song = findSongById(1)
console.log(song?.title ?? 'Song not found')
