document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');

    // --- Utilidades de UI ---
    function displayError(element, message) {
        element.textContent = message;
        element.classList.remove('hidden');
    }

    function hideError(element) {
        element.textContent = '';
        element.classList.add('hidden');
    }

    function displaySuccess(message) {
        successMessage.textContent = message;
        successMessage.classList.remove('hidden');
    }

    function hideSuccess() {
        successMessage.textContent = '';
        successMessage.classList.add('hidden');
    }

    function clearForm() {
        form.reset();
        // Ocultar todos los mensajes de error
        hideError(usernameError);
        hideError(emailError);
        hideError(passwordError);
    }

    // --- Funciones de Validación Pura ---
    function validateUsername(username) {
        if (!username || username.trim() === '') {
            return "El nombre de usuario es obligatorio.";
        }
        if (username.length < 5) {
            return "El nombre de usuario debe tener al menos 5 caracteres.";
        }
        return null; // Válido
    }

    function validateEmail(email) {
        if (!email || email.trim() === '') {
            return "El email es obligatorio.";
        }
        // Expresión regular para email válido
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return "Formato de email inválido.";
        }
        return null; // Válido
    }

    function validatePassword(password) {
        if (!password || password.trim() === '') {
            return "La contraseña es obligatoria.";
        }
        if (password.length < 8) {
            return "La contraseña debe tener al menos 8 caracteres.";
        }
        if (!/[A-Z]/.test(password)) {
            return "La contraseña debe contener al menos una letra mayúscula.";
        }
        if (!/[0-9]/.test(password)) {
            return "La contraseña debe contener al menos un número.";
        }
        return null; // Válido
    }

    // --- Manejador del Envío del Formulario ---
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto

        // Ocultar mensajes previos
        hideSuccess();
        hideError(usernameError);
        hideError(emailError);
        hideError(passwordError);

        let isFormValid = true;

        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Validar nombre de usuario
        const usernameErrorMessage = validateUsername(username);
        if (usernameErrorMessage) {
            displayError(usernameError, usernameErrorMessage);
            isFormValid = false;
        }

        // Validar email
        const emailErrorMessage = validateEmail(email);
        if (emailErrorMessage) {
            displayError(emailError, emailErrorMessage);
            isFormValid = false;
        }

        // Validar contraseña
        const passwordErrorMessage = validatePassword(password);
        if (passwordErrorMessage) {
            displayError(passwordError, passwordErrorMessage);
            isFormValid = false;
        }

        if (isFormValid) {
            displaySuccess('¡Registro exitoso!');
            clearForm(); // Limpia los campos del formulario
        } else {
            // Si el formulario no es válido, no hacemos nada más, los errores por campo ya se muestran.
        }
    });
});