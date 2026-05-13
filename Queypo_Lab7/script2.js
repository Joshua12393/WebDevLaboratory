class InventoryTable {

    constructor(tableBodyId) {
        this.tbody = document.getElementById(tableBodyId);

        this.inventory = [
            { id: 1, name: "Wireless Mouse", price: '$25.00', stock: 10 },
            { id: 2, name: "Keyboard", price: '$45.00', stock: 'Out of stock' },
            { id: 3, name: "Galax Monitor", price: '$50000.00', stock: 20 },
            { id: 4, name: "RTX 9090 1/1", price: '$100000000.00', stock: 1 },
            { id: 5, name: "Gaming Speakers", price: '12345.00', stock: 123 }
        ];
    }

    renderTable() {

        this.tbody.innerHTML = "";

        this.inventory.forEach(product => {

            const stockColor = product.stock === "Out of stock" ? "red" : "black";

            const row = `
                <tr>
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.price}</td>
                    <td style="color: ${stockColor};">${product.stock}</td>
                </tr>
            `;

            this.tbody.innerHTML += row;
        });

    }
}

const table = new InventoryTable("table-body");
table.renderTable();