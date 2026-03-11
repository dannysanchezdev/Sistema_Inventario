function solicitarSoporte() {
    showView('view-support');
    renderBloqueados();
}

function renderBloqueados() {
    const lista = document.getElementById('lista-bloqueados');
    const b = users.filter(u => u.bloqueado);

    if(b.length === 0) {
        lista.innerHTML = "<p>✅ No hay usuarios bloqueados.</p>";
        return;
    }

    lista.innerHTML = "<h4>Cuentas a Desbloquear:</h4>" + b.map(u => `
        <div style="display:flex; justify-content:space-between; margin-bottom:10px; background:#f8fafc; padding:10px; border-radius:8px">
            <span>${u.nombre} (${u.nomina})</span>
            <button class="btn-primary" style="background:#1e293b; font-size:0.7rem" onclick="desbloquearUser('${u.nomina}')">Liberar Acceso</button>
        </div>
    `).join('');
}

function desbloquearUser(nomina) {
    const pin = prompt("SEGURIDAD: Ingrese la clave maestra de Administrador:");
    if (pin === "1234") { // Clave del admin por defecto
        const i = users.findIndex(u => u.nomina === nomina);
        users[i].bloqueado = false;
        users[i].intentos = 0;
        localStorage.setItem('erp_users', JSON.stringify(users));
        alert("Usuario desbloqueado. Ya puede iniciar sesión.");
        renderBloqueados();
    } else {
        alert("PIN Incorrecto.");
    }
}