/*
==================================================
  register.js - Lógica de Validación y Eventos del Formulario de Registro
  (Complementa a global.js para la funcionalidad interactiva)
==================================================
*/

// --- 1. Controladores DOM (Elementos del formulario) ---
const registerForm = document.getElementById('registerForm');
const generalMessage = document.getElementById('general-message'); 
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

// --- 2. Funciones de UTILIDAD ---

/** Muestra un mensaje de error general o de éxito con estilos Candle Paw. */
const displayGeneralMessage = (message, isSuccess = false) => {
    if (generalMessage) {
        generalMessage.textContent = message;
        
        // Limpia las clases de estilo
        generalMessage.classList.remove('success-message-style', 'error-message-style', 'active');
        
        if (message) {
            generalMessage.classList.add('active'); // Muestra el mensaje

            if (isSuccess) {
                generalMessage.classList.add('success-message-style');
            } else {
                generalMessage.classList.add('error-message-style');
            }
        }
    }
};

// --- 3. Lógica de Validación y Registro ---

const handleRegistration = (event) => {
    event.preventDefault(); // Detiene el envío del formulario por defecto

    displayGeneralMessage("", false); 
    
    // Obtener valores de los campos
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const gender = registerForm.querySelector('input[name="gender"]:checked'); 
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const terms = document.getElementById('terms').checked;
    
    let isValid = true;
    let errorMessage = '';

    // Validación de Campos
    
    if (name.length < 2) {
        errorMessage = 'Namn är obligatoriskt (El nombre es obligatorio).';
        isValid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        errorMessage = 'Vänligen ange en giltig e-postadress (Email inválido).';
        isValid = false;
    } else if (!gender) {
        errorMessage = 'Vänligen välj ditt kön (Por favor, selecciona un género).';
        isValid = false;
    } else if (password.length < 8) {
        errorMessage = 'Lösenordet måste vara minst 8 tecken (La contraseña debe tener 8+ caracteres).';
        isValid = false;
    } else if (password !== confirmPassword) {
        errorMessage = 'Lösenorden matchar inte (Las contraseñas no coinciden).';
        isValid = false;
    } else if (!terms) {
        errorMessage = 'Du måste acceptera Användarvillkor (Debes aceptar los Términos).';
        isValid = false;
    }

    // Resultado de la Validación
    if (isValid) {
        // Simulación de éxito
        displayGeneralMessage(`Registrering lyckades! Välkommen, ${name}! (Redirigiendo...)`, true);
        
        registerForm.reset(); 
        
        // Redirigir después de 2 segundos (Ajustar según necesidad)
        setTimeout(() => {
             window.location.href = 'login.html'; 
        }, 2000); 

    } else {
        // Muestra el error de validación
        displayGeneralMessage(errorMessage, false); 
    }
};


// --- 4. Initialisering y Event Listeners ---

document.addEventListener('DOMContentLoaded', () => {
    displayGeneralMessage(""); 
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
});