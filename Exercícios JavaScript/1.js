let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let tentativa;

while (tentativa !== numeroSecreto) {

    tentativa = Number(prompt("Digite um número de 1 a 20"));

    if (numeroSecreto > tentativa) {
        console.log("O número secreto é maior");
    } else if (numeroSecreto < tentativa) {
        console.log("O número secreto é menor");
    } else {
        console.log("ACERTOU!!!");
    }

}