
let mes = parseInt(prompt("Digite o número do mês (1 a 12):"), 10);

if (isNaN(mes) || mes < 1 || mes > 12) {
  console.log("Mês inválido! Insira um valor entre 1 e 12.");
} else if (mes === 12 || mes === 1 || mes === 2) {
  console.log("Verão");
} else if (mes === 3 || mes === 4 || mes === 5) {
  console.log("Outono");
} else if (mes === 6 || mes === 7 || mes === 8) {
  console.log("Inverno");
} else {
  
  console.log("Primavera");
}
