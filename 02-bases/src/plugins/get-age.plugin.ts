import {Temporal} from 'temporal-polyfill'

export const getAge = (birthdate: string):number => {
  const dateBirth = Temporal.PlainDate.from(birthdate)
  const dateNow = Temporal.Now.plainDateISO()
  
  let ageApprox = dateNow.year - dateBirth.year

  if(dateNow.month < dateBirth.month){
    return ageApprox - 1
  }
  if(dateNow.month === dateBirth.month && dateNow.day < dateBirth.day){
    return ageApprox - 1
  }

  return ageApprox
}

export function calcularEdad(birthdate: string): number {
    const hoy = new Date();
    const nacimiento = new Date(birthdate);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    // Ajustar si el cumpleaños no ha pasado este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }
    return edad;
}
