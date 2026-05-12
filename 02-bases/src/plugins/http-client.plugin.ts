import axios from 'axios'

const httpClientPlugin = {
  get: async (url: string) => {
    const response = await axios.get(url)
    return response.data
  }
}

export const http = httpClientPlugin
