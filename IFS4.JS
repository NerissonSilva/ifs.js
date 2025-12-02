
const numeroSecreto = 7; 

let palpite = parseInt(prompt("Adivinhe o número secreto:"), 10);

if (isNaN(palpite)) {
  console.log("Entrada inválida — digite um número.");
} else if (palpite < numeroSecreto) {
  console.log("Muito baixo!");
} else if (palpite > numeroSecreto) {
  console.log("Muito alto!");
} else {
  console.log("Parabéns, você acertou!");
}
