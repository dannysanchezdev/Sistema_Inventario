let users = JSON.parse(localStorage.getItem('erp_users')) || [
    { nomina: "EMP100", nombre: "Admin", rol: "1", pass: "1234", user: "admin" }
];
let inventory = JSON.parse(localStorage.getItem('erp_inv')) || [];
let auditLogs = JSON.parse(localStorage.getItem('erp_logs')) || [];
let cart = [];
let currentUser = null;

const rolesMap = { "1":"Administrador 👑", "2":"Gerente 👔", "3":"Operario 🛠️", "4":"Vendedor 🛍️" };

function showView(viewId) {
    document.getElementById('view-login').classList.add('hidden');
    document.getElementById('view-menu').classList.add('hidden');
    document.getElementById('main-content').classList.add('hidden');
    
    const sections = ['view-pos', 'view-inventory', 'view-admin', 'view-logs'];
    sections.forEach(id => document.getElementById(id).classList.add('hidden'));

    if (viewId === 'view-menu') {
        document.getElementById('view-menu').classList.remove('hidden');
    } else {
        document.getElementById('main-content').classList.remove('hidden');
        document.getElementById(viewId).classList.remove('hidden');
    }

    if(viewId === 'view-inventory' || viewId === 'view-pos') renderInventory();
    if(viewId === 'view-admin') renderUsersTable();
    if(viewId === 'view-logs') renderLogs();
}

function addLog(accion, detalle) {
    auditLogs.unshift({ fecha: new Date().toLocaleString(), usuario: currentUser.nombre, accion, detalle });
    localStorage.setItem('erp_logs', JSON.stringify(auditLogs));
}

function renderLogs() {
    document.getElementById('table-logs').innerHTML = auditLogs.map(l => `<tr><td>${l.fecha}</td><td>${l.usuario}</td><td><b>${l.accion}</b></td><td>${l.detalle}</td></tr>`).join('');
}