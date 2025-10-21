// --- 1. Definición de Variables de Elementos HTML (Constantes) ---

// Elementos principales del formulario
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Elementos para mostrar errores (Asegúrate que los IDs coincidan con el HTML)
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

// Botón de Crear Cuenta (usando el ID que añadimos en el HTML)
const createButton = document.getElementById("create-btn"); 

// --- 2. Funciones de Ayuda ---

/**
 * Muestra u oculta un mensaje de error en un elemento HTML específico.
 * @param {HTMLElement} errorElement - El elemento span/p donde mostrar el error.
 * @param {string} message - El mensaje a mostrar (cadena vacía para ocultar).
 */
const displayError = (errorElement, message) => {
    if (errorElement) {
        errorElement.textContent = message;
        // La clase 'active' se usará en CSS para darle estilo (ej. display: block; color: red;)
        if (message) {
            errorElement.classList.add('active'); 
        } else {
            errorElement.classList.remove('active'); 
        }
    }
};

// --- 3. Funciones de Lógica Principal ---

const handleLogin = (e) => {
    e.preventDefault(); 
    
    // Obtención de valores (de forma segura, en caso de que los elementos no existan)
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    let isValid = true; 

    // Limpiar errores anteriores
    displayError(emailError, "");
    displayError(passwordError, "");

    // --- Validación ---
    
    if (!email) {
        displayError(emailError, "El correo electrónico es obligatorio.");
        isValid = false;
    } 
    // Usamos checkValidity() si el input existe y es de tipo="email"
    else if (emailInput && !emailInput.checkValidity()) {
         displayError(emailError, "Introduce un formato de correo válido.");
         isValid = false;
    }
    
    if (!password) {
        displayError(passwordError, "La contraseña es obligatoria.");
        isValid = false;
    }

    // --- Acción de Éxito ---
    if (isValid) {
        // En un proyecto real: Llamada a la API/Servidor para autenticar
        console.log(`[LOGIN OK] Autenticando usuario: ${email}`);
        alert(`¡Bienvenido de nuevo, ${email}!`); // Puedes reemplazar esto con una redirección real
    }
};

const redirectToCreateAccount = () => {
    console.log("Redirigiendo a /registro...");
    alert("Redirigiendo a crear cuenta..."); // Simulación de redirección
    // window.location.href = "/registro"; 
};

// --- 4. Event Listeners ---

// Se comprueba que los elementos existan antes de añadir el listener
if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}