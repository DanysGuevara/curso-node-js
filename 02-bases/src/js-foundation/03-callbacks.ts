type Callback = (err?: string, user?: User) => void

interface User {
  id: number
  name: string
} 

const users: User[] = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Doe' },
  { id: 3, name: 'Bob Smith' }
]

function getUserById (id:number, callback: Callback) {
  const user = users.find(function (user) {
    return user.id === id
  })

  if (!user) {
    return callback(`Usuario no encontrado con id: ${id}`)
  }

  callback(undefined, user)
}

module.exports = {
  getUserById
}
