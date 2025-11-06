let repartir = 0;
let entregar = "Entregar dulce";

for (let i = 0; i <= 10; i++){
  repartir = prompt("Ingrese 'si' si el niño ya tiene un dulce, y 'no' si no tiene dulce")

  if (repartir == "no") {
    alert(entregar)
  }
}