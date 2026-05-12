type Callback = (err: string | null, user?: any) => void

const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Doe' },
  { id: 3, name: 'Bob Smith' }
]

const getUserById = (id: number, callback: Callback) => {
  const user = users.find(user => user.id === id)

  if (!user) {
    return callback(`Usuario no encontrado con id: ${id}`)
  }

  callback(null, user)
}

module.exports = {
  getUserById
}
