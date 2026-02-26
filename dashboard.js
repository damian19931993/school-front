document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay token (si no, redirigir al login)
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    // Obtener datos del usuario
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('email');
    const roleName = localStorage.getItem('roleName');

    // Mostrar datos del usuario
    document.getElementById('userEmail').textContent = userEmail;
    document.getElementById('userId').textContent = userId;
    document.getElementById('userRole').textContent = roleName;
    document.getElementById('userInfo').textContent = `Has iniciado sesión como ${userEmail}`;

    // Botón de logout
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
        // Limpiar localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('email');
        localStorage.removeItem('roleName');

        // Limpiar historial para evitar que vuelva con el botón back
        window.history.pushState(null, null, window.location.href);

        // Redirigir al login
        window.location.href = 'index.html';
    });

    // Evitar que se pueda volver atrás al login una vez loggeado
    window.history.pushState(null, null, window.location.href);
    window.addEventListener('popstate', function() {
        // Si intenta ir atrás, simplemente empujar el estado nuevamente
        window.history.pushState(null, null, window.location.href);
    });

    // Agregar funcionalidad a las tarjetas (opcional)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Card clicked:', this.textContent);
            // Aquí puedes agregar la lógica para cada sección
        });
    });
});
