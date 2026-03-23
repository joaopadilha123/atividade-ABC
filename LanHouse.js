function calcular() {
    let valor = Number(document.getElementById("valor15").value);
    let tempo = Number(document.getElementById("tempo").value);

    let blocos = Math.ceil(tempo / 15);
    let total = blocos * valor;

    document.getElementById("res").innerHTML =
        "Blocos: " + blocos + "<br>" +
        "Total: R$ " + total.toFixed(2);
}