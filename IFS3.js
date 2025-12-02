// pedir um número ao usuário (1 a 7)
let numero = parseInt(prompt("Digite um número de 1 a 7:"), 10);

if (isNaN(numero) || numero < 1 || numero > 7) {
  console.log("Número inválido!");
} else if (numero === 1) {
  console.log("Domingo");
} else if (numero === 2) {
  console.log("Segunda-feira");
} else if (numero === 3) {
  console.log("Terça-feira");
} else if (numero === 4) {
  console.log("Quarta-feira");
} else if (numero === 5) {
  console.log("Quinta-feira");
} else if (numero === 6) {
  console.log("Sexta-feira");
} else {
  // se não caiu nos anteriores e é válido, deve ser 7
  console.log("Sábado");
}
