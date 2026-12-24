// Ejercicio de catálogo: los datos introducidos se muestran como texto, no HTML.
const lists = [];

function add() {
    const id = $("#itemID").val().trim();
    const name = $("#itemName").val().trim();
    const rawPrice = $("#itemPrice").val().trim();
    const price = Number(rawPrice);
    if (!id || !name || !/^\d+$/.test(rawPrice) || !Number.isSafeInteger(price) || price < 0) {
        alert("Ingrese un identificador, un nombre y un precio entero válido en CLP.");
        return;
    }
    if (lists.some(item => item.id === id)) {
        alert("Ya existe un producto con ese identificador.");
        return;
    }
    if (!Number.isSafeInteger(lists.reduce((sum, item) => sum + item.price, 0) + price)) {
        alert("El total excede el rango de valores admitido.");
        return;
    }

    lists.push({ id, name, price });
    $("#itemID, #itemName, #itemPrice").val("");
    const itemList = $("#itemList").empty();
    lists.forEach(item => {
        const row = $("<tr>");
        row.append($("<td>").text(item.id));
        row.append($("<td>").text(item.name));
        row.append($("<td>").text("$ " + item.price));
        itemList.append(row);
    });
    totalPrice();
    alert("Producto agregado exitosamente.");
}

function totalPrice() {
    const total = lists.reduce((sum, item) => sum + item.price, 0);
    $("#sumaTotal").text("$Total: " + total);
}
