
let valor = parseFloat(prompt("Digite o valor da compra (em reais):"));

if (isNaN(valor) || valor < 0) {
  console.log("Valor inválido! Insira um número válido para o valor da compra.");
} else if (valor < 100) {
  console.log("Sem desconto. Total a pagar: R$ " + valor.toFixed(2));
} else if (valor >= 100 && valor <= 500) {
  let valorComDesconto = valor * 0.90; 
  console.log("Desconto de 10%. Total a pagar: R$ " + valorComDesconto.toFixed(2));
} else {
  
  let valorComDesconto = valor * 0.80; 
  console.log("Desconto de 20%. Total a pagar: R$ " + valorComDesconto.toFixed(2));
}
