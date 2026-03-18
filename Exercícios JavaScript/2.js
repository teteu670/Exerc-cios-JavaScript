let computador;
let jogador;

jogador = prompt("escolha: pedra, papel ou tesoura").toLowerCase();

let opcoes = ["pedra","papel","tesoura"];
let numero = Math.floor(Math.random() * 3);

computador = opcoes[numero];

console.log("Jogador:", jogador);
console.log("Computador:", computador);

if (jogador === computador) {
    console.log("empate");
} else if (
    (jogador === "pedra" && computador === "tesoura") ||
    (jogador === "tesoura" && computador === "papel") ||
    (jogador === "papel" && computador === "pedra")
) {
    console.log("voce ganhou!");
} else {
    console.log("computador ganhou!");
}