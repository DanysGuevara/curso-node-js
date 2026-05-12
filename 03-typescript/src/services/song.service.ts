import { songs } from "../data/songs";

export const findSongById = (id: number) => {
  return songs.find(song => song.id === id)
}