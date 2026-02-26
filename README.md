# 🎓 Login Frontend

Una página de login moderna y bonita construida con HTML, CSS y JavaScript vanilla.

## 📋 Características

✅ Diseño moderno y responsivo  
✅ Conexión con backend en http://localhost:8080/api/v1/auth/login  
✅ Manejo de errores de autenticación (401)  
✅ Almacenamiento seguro de tokens en localStorage  
✅ Protección contra volver al login si ya estás loggeado  
✅ Dashboard personalizado con información del usuario  
✅ Animaciones suaves  
✅ Compatible con todos los navegadores modernos

## 🚀 Cómo usar

### 1. **Requisitos**
- Tu backend debe estar corriendo en `http://localhost:8080`
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

### 2. **Iniciar**
Simplemente abre `index.html` en tu navegador:
```bash
# Opción 1: Doble click en index.html
# Opción 2: Desde VS Code, click derecho > Open with Live Server
# Opción 3: Usar un servidor web local (python, node, etc)
```

### 3. **Usar Live Server (Recomendado)**
Para evitar problemas CORS, instala la extensión "Live Server" en VS Code:
- Abre VS Code
- Ve a Extensiones y busca "Live Server"
- Instala la extensión de Ritwick Dey
- Click derecho en `index.html` > "Open with Live Server"

## 📁 Estructura del Proyecto

```
frontend/
├── index.html        # Página de login
├── dashboard.html    # Página principal (después de autenticarse)
├── script.js         # Lógica del login
├── dashboard.js      # Lógica del dashboard
├── styles.css        # Estilos (responsivos)
└── README.md         # Este archivo
```

## 🔐 Flujo de Autenticación

1. **Usuario entra en index.html**
   - Si ya tiene token guardado en localStorage, redirige automáticamente al dashboard

2. **Completa el formulario de login**
   - Email: `sol.fernandez@example.com`
   - Contraseña: `1234`

3. **Backend responde (exitoso)**
   ```json
   {
       "userId": 6,
       "email": "sol.fernandez@example.com",
       "token": "eyJhbGciOiJIUzI1NiJ9...",
       "roleName": "ROLE_STUDENT"
   }
   ```
   - Se guardan los datos en localStorage
   - Redirige a dashboard.html

4. **Backend responde (error 401)**
   ```json
   {
       "timestamp": "2026-02-25T19:14:45.6136382",
       "status": 401,
       "error": "Invalid Credentials",
       "message": "Email o contraseña incorrectos"
   }
   ```
   - Muestra el error en pantalla
   - Usuario puede reintentar

5. **En el dashboard**
   - Se muestra información del usuario
   - Si hace click en "Cerrar sesión", limpia el localStorage y redirige al login
   - Si presiona el botón back del navegador, permanece en el dashboard (no vuelve al login)

## 🎨 Personalización

### Cambiar colores
Edita `styles.css` y busca:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```
Cambia los códigos hexadecimales por los colores que desees.

### Cambiar emoji
En `index.html` y `dashboard.html`, busca `🎓` y cámbialo por otro.

## 🐛 Solución de Problemas

### "Error de conexión"
- Verifica que tu backend esté corriendo en `http://localhost:8080`
- Si usas un navegador local sin servidor, puede haber problemas CORS. Usa Live Server.

### Las credenciales no funcionan
- Asegúrate de que tu backend esté funcionando
- Verifica que el usuario existe en la base de datos

### Token no se guarda
- Abre las DevTools (F12) > Application > Local Storage
- Verifica que los datos se estén guardando

## 📝 Notas Importantes

- El token se almacena en `localStorage`. En producción, considera usar `sessionStorage` o cookies HttpOnly.
- Para mayor seguridad, implementa HTTPS en producción.
- Considera agregar validación adicional en el backend.
- Los datos sensibles (como el token) deberían estar protegidos.

## 💡 Mejoras Futuras

- Agregar "Recuérdame" para login persistente
- Implementar "¿Olvidaste tu contraseña?"
- Agregar autenticación de dos factores
- Validación de contraseña fuerte
- Tema oscuro

---

**¡Listo para usar!** 🚀
