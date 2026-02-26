document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const btnLogin = document.querySelector('.btn-login');
    const btnText = document.getElementById('btnText');
    const spinner = document.getElementById('spinner');

    // Si ya está loggeado, redirigir al dashboard
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'dashboard.html';
        return;
    }

    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validar que los campos no estén vacíos
        if (!emailInput.value.trim() || !passwordInput.value.trim()) {
            showError('Por favor completa todos los campos');
            return;
        }

        // Validar formato de email
        if (!isValidEmail(emailInput.value)) {
            showError('Por favor ingresa un email válido');
            return;
        }

        // Limpiar mensaje de error
        hideError();

        // Deshabilitar botón y mostrar spinner
        btnLogin.disabled = true;
        btnText.style.display = 'none';
        spinner.classList.remove('hidden');

        try {
            const response = await fetch('http://192.168.0.9:8080/api/v1/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: emailInput.value.trim(),
                    password: passwordInput.value.trim()
                })
            });

            const data = await response.json();

            if (response.ok && response.status === 200) {
                // Login exitoso
                // Guardar datos en localStorage
                localStorage.setItem('token', data.token);
                localStorage.setItem('userId', data.userId);
                localStorage.setItem('email', data.email);
                localStorage.setItem('roleName', data.roleName);

                // Pequeña pausa visual antes de redirigir
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            } else if (response.status === 401) {
                // Credenciales inválidas
                showError(data.message || 'Email o contraseña incorrectos');
                passwordInput.value = ''; // Limpiar contraseña
            } else {
                // Otro error
                showError(data.message || 'Error al iniciar sesión');
            }
        } catch (error) {
            console.error('Error:', error);
            showError('Error de conexión. Verifica que el servidor esté disponible en http://localhost:8080');
        } finally {
            // Re-habilitar botón y ocultar spinner
            btnLogin.disabled = false;
            btnText.style.display = 'inline';
            spinner.classList.add('hidden');
        }
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        errorMessage.style.display = 'block';
    }

    function hideError() {
        errorMessage.classList.remove('show');
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 300);
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Permitir Enter para enviar el formulario
    emailInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            passwordInput.focus();
            e.preventDefault();
        }
    });

    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
});
