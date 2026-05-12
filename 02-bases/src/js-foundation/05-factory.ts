type getAgeFn = (birthdate: string) => number
type getUUIDFn = () => string

interface PersonBuilderDependencies {
  getAge: getAgeFn
  getUUID: getUUIDFn
}

export const makePersonBuilder = ({ getAge, getUUID } : PersonBuilderDependencies) => {
  return ({ name, birthdate } : { name: string, birthdate: string }) => {
    return {
      id: getUUID(),
      name,
      birthdate,
      age: getAge(birthdate)
    }
  }
}
