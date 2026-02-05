// Generar número secreto entre 1 y 10
const secreto = Math.floor(Math.random() * 10) + 1;
console.log("Número secreto (debug):", secreto);

// Arreglo para almacenar intentos usados
let usados = [];
let intentosRestantes = 3;

// Función para detectar números repetidos
function yaUsado(numero, lista) {
  return lista.includes(numero);
}

// Lógica principal del juego
while (intentosRestantes > 0) {
  let entrada = prompt("Ingresa un número entre 1 y 10:");
  let numero = parseInt(entrada);

  // Validación de entrada
  if (isNaN(numero) || numero < 1 || numero > 10) {
    alert("Número inválido. Debe estar entre 1 y 10.");
    continue;
  }

  // Validar número repetido
  if (yaUsado(numero, usados)) {
    alert("Ese número ya fue ingresado. Intenta con otro.");
    continue;
  }

  // Guardar intento válido
  usados.push(numero);
  document.getElementById("historial").innerHTML =
    `Intentos: ${usados.join(", ")}`;

  // Comparación con el número secreto
  if (numero === secreto) {
    alert("Adivinaste el número.");
    break;
  } else {
    intentosRestantes--;
    if (intentosRestantes > 0) {
      alert("Número incorrecto. Intentos restantes: " + intentosRestantes);
    }
  }
}

// Mensaje final si se acaban los intentos
if (intentosRestantes === 0) {
  alert("Sin aciertos. El número era: " + secreto);
}