const makePersonBuilder = ({ getAge, getUUID }) => {
  return ({ name, birthdate }) => {
    return {
      id: getUUID(),
      name,
      birthdate,
      age: getAge(birthdate)
    }
  }
}

module.exports = {
  makePersonBuilder
}
