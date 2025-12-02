
let numero = parseInt(prompt("Digite um número:"), 10);

if (isNaN(numero)) {
  console.log("Número inválido!");
} else if (numero % 2 === 0) {
  console.log("O número é par.");
} else {
  console.log("O número é ímpar.");
}
