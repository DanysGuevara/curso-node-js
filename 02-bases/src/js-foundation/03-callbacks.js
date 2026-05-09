const users = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Doe' },
  { id: 3, name: 'Bob Smith' }
]

function getUserById (id, callback) {
  const user = users.find(function (user) {
    return user.id === id
  })

  if (!user) {
    return callback(`Usuario no encontrado con id: ${id}`)
  }

  callback(null, user)
}

module.exports = {
  getUserById
}
