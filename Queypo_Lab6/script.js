const tbody = document.getElementById("table-body");

const inventory = [
    { id: 1, name: "Wireless Mouse", price: '$25.00' , stock: 10 }, //index 0
    { id: 2, name: "Keyboard", price: '$45.00', stock: 'Out of stock' }, //1
    { id: 3, name: "Galax Monitor", price: '$50000.00', stock: 20 }, //2
    { id: 4, name: "RTX 9090 1/1", price: '$100000000.00', stock: 1 }, //3
    { id: 5, name: "Gaming Speakers", price: '12345.00', stock: 123 } // index 4
];

function renderTable() {
    tbody.innerHTML = "";
                    //product parang index
    inventory.forEach(product => {

        const stockColor = product.stock === "Out of stock" ? "red" : "black";

        const row = 
        `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td style="color: ${stockColor};">${product.stock}</td>
            </tr>
        `;

        tbody.innerHTML += row;
    });
}

renderTable();