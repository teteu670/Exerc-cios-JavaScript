let linhas = Number(prompt("digite o tamanho do triangulo:"));

for (let i = 1; i <= linhas; i++) {
    let linha = "";

    for (let j = 1; j <= i; j++) {
        linha += "*";
    }

    console.log(linha);
}