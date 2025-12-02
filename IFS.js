
let num1 = parseFloat(prompt("Digite o primeiro número:"));
let num2 = parseFloat(prompt("Digite o segundo número:"));
let num3 = parseFloat(prompt("Digite o terceiro número:"));

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
  console.log("Valor inválido! Digite apenas números.");
} else if (num1 >= num2 && num1 >= num3) {
  console.log("O maior número é: " + num1);
} else if (num2 >= num1 && num2 >= num3) {
  console.log("O maior número é: " + num2);
} else {
  console.log("O maior número é: " + num3);
}
