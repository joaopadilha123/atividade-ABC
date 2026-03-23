function calcular() {
    let nome = document.getElementById("produto").value;
    let preco = Number(document.getElementById("preco").value);

    let terceiro = preco / 2;
    let total = preco * 2 + terceiro;

    document.getElementById("res").innerHTML =
        "Produto: " + nome + "<br>" +
        "Leve 3 por: R$ " + total.toFixed(2) + "<br>" +
        "3º com desconto: R$ " + terceiro.toFixed(2);
}