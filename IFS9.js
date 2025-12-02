
let idade = parseInt(prompt("Digite sua idade:"), 10);

if (isNaN(idade) || idade < 0) {
  console.log("Idade inválida!");
} else if (idade < 16) {
  console.log("Não pode votar.");
} else if ((idade >= 16 && idade < 18) || idade > 70) {
  console.log("Voto facultativo.");
} else {  
  console.log("Voto obrigatório.");
}
