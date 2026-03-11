function renderUsersTable() {
    const tbody = document.getElementById('table-users-body');
    if (!tbody) return;

    tbody.innerHTML = users.map((u, i) => `
        <tr>
            <td><b>${u.nomina || 'S/N'}</b></td>
            <td>${u.nombre}</td>
            <td>${u.puesto || 'No asignado'}</td>
            <td>${rolesMap[u.rol]}</td>
            <td>
                <button class="btn-warn" onclick="editUser(${i})">✏️</button>
                ${u.rol !== "1" ? `<button class="btn-danger" onclick="deleteUser(${i})">🗑️</button>` : ''}
            </td>
        </tr>
    `).join('');
}

function editUser(i) {
    const u = users[i];
    
    // Llenamos los campos del formulario
    document.getElementById('u-nombre').value = u.nombre;
    document.getElementById('u-pass').value = u.pass;
    document.getElementById('u-puesto').value = u.puesto || "";
    document.getElementById('u-rol').value = u.rol;
    document.getElementById('u-index').value = i;

    // Cambiamos los botones para que diga "Actualizar"
    document.getElementById('btn-save-user').style.display = "none";
    document.getElementById('btn-update-user').style.display = "block";
    
    // Hacemos scroll hacia arriba para que el usuario vea el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateUser() {
    const i = document.getElementById('u-index').value;
    
    // Actualizamos el objeto en el array
    users[i].nombre = document.getElementById('u-nombre').value;
    users[i].pass = document.getElementById('u-pass').value;
    users[i].puesto = document.getElementById('u-puesto').value;
    users[i].rol = document.getElementById('u-rol').value;

    localStorage.setItem('erp_users', JSON.stringify(users));
    
    // Resetear formulario
    limpiarFormUser();
    renderUsersTable();
    alert("Usuario actualizado con éxito ✅");
}

function deleteUser(i) {
    if (confirm(`¿Seguro que deseas eliminar a ${users[i].nombre}?`)) {
        users.splice(i, 1);
        localStorage.setItem('erp_users', JSON.stringify(users));
        renderUsersTable();
    }
}

function limpiarFormUser() {
    document.getElementById('u-nombre').value = "";
    document.getElementById('u-pass').value = "";
    document.getElementById('u-puesto').value = "";
    document.getElementById('u-index').value = "";
    document.getElementById('btn-save-user').style.display = "block";
    document.getElementById('btn-update-user').style.display = "none";
}