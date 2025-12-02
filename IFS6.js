
let usuario = prompt("Digite o usuário:");
let senha = prompt("Digite a senha:");

if (usuario === "admin" && senha === "1234") {
  console.log("Login bem-sucedido");
} else {
  console.log("Usuário ou senha inválidos");
}
