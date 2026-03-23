function calcular() {
    let nome = document.getElementById("medicamento").value;
    let preco = Number(document.getElementById("preco").value);

    let total = preco * 2;
    let centavos = total % 1;
    let final = total - centavos;

    document.getElementById("res").innerHTML =
        "Medicamento: " + nome + "<br>" +
        "Total: R$ " + total.toFixed(2) + "<br>" +
        "Desconto: R$ " + centavos.toFixed(2) + "<br>" +
        "Promoção: R$ " + final.toFixed(2);
}
