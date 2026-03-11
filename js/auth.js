function handleLogin() {
    const u = document.getElementById('login-user').value;
    const p = document.getElementById('login-pass').value;
    const user = users.find(x => x.user === u || x.nomina === u);

    if (user && user.pass === p) {
        currentUser = user;
        const rol = parseInt(user.rol);
        
        // Configurar UI
        document.getElementById('nav-user-info').innerText = `${user.nombre} | ${rolesMap[user.rol]}`;
        document.getElementById('welcome-msg').innerText = `Hola, ${user.nombre} 👋`;

        // Habilitar/Deshabilitar botones del Menú Central
        // Vendedor(4) solo Ventas | Operario(3) e Inv | Admin(1) Todo
        document.getElementById('btn-opt-ventas').disabled = (rol === 3); 
        document.getElementById('btn-opt-inv').disabled = (rol === 4);    
        document.getElementById('btn-opt-personal').disabled = (rol !== 1); 
        document.getElementById('btn-opt-logs').disabled = (rol > 2);    

        showView('view-menu');
    } else {
        alert("❌ Credenciales incorrectas");
    }
}