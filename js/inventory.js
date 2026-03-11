function renderInventory() {
    // Tabla Gestión
    const tInv = document.getElementById('table-inventory');
    if(tInv) tInv.innerHTML = inventory.map((p, i) => `
        <tr><td>${p.nombre}</td><td>${p.stock}</td><td>$${p.venta}</td>
        <td>
            <button class="btn-warn" onclick="editProduct(${i})">✏️</button>
            <button class="btn-danger" onclick="deleteProduct(${i})">🗑️</button>
        </td></tr>`).join('');

    // Tabla Ventas
    const tPos = document.getElementById('table-pos-inv');
    if(tPos) tPos.innerHTML = inventory.map((p, i) => `
        <tr><td><b>${p.nombre}</b><br><small>Stock: ${p.stock}</small></td><td>$${p.venta}</td>
        <td><button onclick="addToCart(${i})">➕</button></td></tr>`).join('');
}

function saveProduct() {
    const nom = document.getElementById('p-nombre').value;
    const ven = document.getElementById('p-venta').value;
    const sto = document.getElementById('p-stock').value;
    if(!nom || !ven) return alert("Faltan datos");

    inventory.push({ sku: "P"+Date.now(), nombre: nom, venta: parseFloat(ven), stock: parseInt(sto) });
    localStorage.setItem('erp_inv', JSON.stringify(inventory));
    addLog("📦 ALTA", nom);
    limpiarFormInv();
    renderInventory();
}

function editProduct(i) {
    const p = inventory[i];
    document.getElementById('p-nombre').value = p.nombre;
    document.getElementById('p-venta').value = p.venta;
    document.getElementById('p-stock').value = p.stock;
    document.getElementById('p-index').value = i;
    document.getElementById('btn-save-prod').style.display = "none";
    document.getElementById('btn-update-prod').style.display = "block";
}

function updateProduct() {
    const i = document.getElementById('p-index').value;
    inventory[i].nombre = document.getElementById('p-nombre').value;
    inventory[i].venta = parseFloat(document.getElementById('p-venta').value);
    inventory[i].stock = parseInt(document.getElementById('p-stock').value);
    localStorage.setItem('erp_inv', JSON.stringify(inventory));
    addLog("🔄 MODIF", inventory[i].nombre);
    limpiarFormInv();
    renderInventory();
}

function deleteProduct(i) {
    if(confirm("¿Eliminar producto?")) {
        addLog("🗑️ ELIMIN", inventory[i].nombre);
        inventory.splice(i, 1);
        localStorage.setItem('erp_inv', JSON.stringify(inventory));
        renderInventory();
    }
}

function limpiarFormInv() {
    document.getElementById('p-nombre').value = "";
    document.getElementById('p-venta').value = "";
    document.getElementById('p-stock').value = "";
    document.getElementById('btn-save-prod').style.display = "block";
    document.getElementById('btn-update-prod').style.display = "none";
}

// Lógica de Carrito Simplificada
function addToCart(i) {
    if(inventory[i].stock <= 0) return alert("Sin stock");
    inventory[i].stock--;
    const p = inventory[i];
    const exist = cart.find(x => x.nombre === p.nombre);
    if(exist) { exist.cant++; exist.subtotal = exist.cant * exist.venta; }
    else { cart.push({ nombre: p.nombre, venta: p.venta, cant: 1, subtotal: p.venta }); }
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const total = cart.reduce((s, p) => s + p.subtotal, 0);
    document.getElementById('cart-total').innerText = total.toFixed(2);
    document.getElementById('cart-list').innerHTML = cart.map(p => `<p>${p.cant}x ${p.nombre} - $${p.subtotal}</p>`).join('');
    renderInventory();
}

function calcularCambio() {
    const total = parseFloat(document.getElementById('cart-total').innerText);
    const pago = parseFloat(document.getElementById('v-pago').value) || 0;
    document.getElementById('v-cambio').value = (pago - total).toFixed(2);
}

function finalizarVenta() {
    const total = parseFloat(document.getElementById('cart-total').innerText);
    const pago = parseFloat(document.getElementById('v-pago').value);
    if(pago < total || isNaN(pago)) return alert("Pago insuficiente");
    
    // Preparar ticket e imprimir
    const tkt = document.getElementById('ticket-print');
    tkt.innerHTML = `<h2>TICKET</h2><p>Atendió: ${currentUser.nombre}</p><hr>${cart.map(p => `<p>${p.cant} ${p.nombre} $${p.subtotal}</p>`).join('')}<hr><h3>Total: $${total}</h3>`;
    window.print();
    
    addLog("💰 VENTA", `Total $${total}`);
    cart = [];
    localStorage.setItem('erp_inv', JSON.stringify(inventory));
    actualizarCarritoUI();
    showView('view-menu');
}