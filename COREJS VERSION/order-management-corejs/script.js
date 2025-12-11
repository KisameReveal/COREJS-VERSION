document.getElementById("add").addEventListener("click", function () {
    let qty = parseFloat(document.getElementById("qty").value);
    let price = parseFloat(document.getElementById("price").value);

    let total = qty * price;
    document.getElementById("total").textContent = total;
});
