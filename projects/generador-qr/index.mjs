import inquirer from "inquirer";
import qrcode from "qrcode";
import process from "process";
import crypto from "crypto";
import { mkdir } from "node:fs/promises";
const { pathname: root } = new URL("./", import.meta.url);


async function makeDirectory(path,nameFolder){
  let dirFolder = await mkdir(`${path}/${nameFolder}`,{
    recursive: true
  })
  return dirFolder;
}

makeDirectory(root,'qr').catch((error) => {
  console.log('Error al crear el directorio', error);
});

inquirer.prompt([
    {
        type: 'input',
        name: 'data',
        message: 'Ingrese el texto o URL'
    }
  ])
  .then((answers) => {
    const uuid = crypto.randomUUID(); 
    const name = `./qr/codigo_qr_${uuid}.png`
    qrcode.toFile(name,answers.data)
    .catch((error) => {
      console.log('Error al crear el QR', error);
    })
  })
  .catch((error) => {
    if (error.isTtyError) {
      console.log('Error el proceso de creacion del qr', error);
    } else {
      // Something else went wrong``	
    }
    process.exit(1);
  });


