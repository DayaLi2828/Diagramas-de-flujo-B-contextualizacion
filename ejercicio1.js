// Construye un diagrama de flujo que muestre los números del 1 al 10, pero que solo
// imprima los números pares.
// (Pista: usa un ciclo con una condición que evalúe si el número es par).

let numeroPar = 0;
for (let i = 0; i <= 10; i++) {
  
  if (i % 2 == 0) {
    numeroPar = i;
    console.log("Los multiplos de 2 son: ", numeroPar)
  }
}