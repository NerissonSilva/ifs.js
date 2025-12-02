// pedir peso e altura ao usuário
let peso = parseFloat(prompt("Digite seu peso em kg:"));
let altura = parseFloat(prompt("Digite sua altura em metros (ex: 1.75):"));

if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
  console.log("Peso ou altura inválidos!");
} else {
  let imc = peso / (altura * altura);
  console.log("Seu IMC é: " + imc.toFixed(2));

  if (imc < 18.5) {
    console.log("Abaixo do peso");
  } else if (imc < 25) {
    console.log("Normal");
  } else if (imc < 30) {
    console.log("Sobrepeso");
  } else {
    console.log("Obesidade");
  }
}
