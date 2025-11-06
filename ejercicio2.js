let preguntar = 0;
let respuesta = 0;
let bandera = false

for (let i = 0; i <= 5; i++){
  if (bandera) {
    break
  }

  for (let j = 1; j <= 10; j++) {
    respuesta = 5*j
    preguntar = prompt(`Ingrese la multiplicacion de 5 *${j}`)
    if (preguntar == respuesta) {
      console.log(`El resultado correcto es: ${respuesta}`)
    }
    else {
      console.log("Incorrecto")
      bandera = true
      break;
    }
  }
  
}