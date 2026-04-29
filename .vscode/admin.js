// Initial Data
let inventory = [
    { name: "Celestial Ruby Ring", sku: "WJ-001", price: 2450, stock: "In Stock" },
    { name: "Starlight Diamond Band", sku: "WJ-042", price: 3100, stock: "Low Stock" },
    { name: "Golden Crescent Ring", sku: "WJ-088", price: 1850, stock: "In Stock" },
    { name: "Infinite Emerald Band", sku: "WJ-102", price: 2900, stock: "Out of Stock" }
];

// --- 1. Load Inventory Function ---
function loadInventory() {
    const tableBody = document.getElementById('inventory-body');
    tableBody.innerHTML = '';
    
    inventory.forEach((item, index) => {
        tableBody.innerHTML += `
            <tr>
                <td><strong>${item.name}</strong></td>
                <td>${item.sku}</td>
                <td>$${item.price.toLocaleString()}</td>
                <td><span class="status-pill ${item.stock.replace(' ', '-').toLowerCase()}">${item.stock}</span></td>
                <td><button class="btn-delete" onclick="deleteProduct(${index})">Delete</button></td>
            </tr>
        `;
    });
    document.getElementById('product-total').innerText = `${inventory.length} Items in Vault`;
}

// --- 2. Add New Product Logic ---
document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newProd = {
        name: document.getElementById('pName').value,
        sku: document.getElementById('pSku').value,
        price: parseInt(document.getElementById('pPrice').value),
        stock: "In Stock"
    };

    inventory.push(newProd);
    loadInventory();
    toggleModal(false);
    this.reset();
    showNotification("Product Added Successfully!");
});

// --- 3. UI Helpers ---
function toggleModal(show) {
    const modal = document.getElementById('productModal');
    modal.style.display = show ? 'flex' : 'none';
}

function deleteProduct(index) {
    if(confirm("Are you sure you want to remove this piece?")) {
        inventory.splice(index, 1);
        loadInventory();
    }
}

function filterTable() {
    let input = document.getElementById("adminSearch").value.toUpperCase();
    let rows = document.getElementById("inventory-body").getElementsByTagName("tr");
    
    for (let i = 0; i < rows.length; i++) {
        let text = rows[i].innerText.toUpperCase();
        rows[i].style.display = text.indexOf(input) > -1 ? "" : "none";
    }
}

// Update Real-time Clock
setInterval(() => {
    const now = new Date();
    document.getElementById('current-time').innerText = now.toLocaleTimeString();
}, 1000);

// Initialize
window.onload = loadInventory;