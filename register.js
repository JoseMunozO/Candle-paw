/*
==================================================
  register.js - Valideringslogik och Händelser för Registreringsformuläret
  (Kompletterar global.js för interaktiv funktionalitet)
==================================================
*/

// --- 1. DOM-kontroller (Formulärelement) ---
const registerForm = document.getElementById('registerForm');
const generalMessage = document.getElementById('general-message'); 
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

// --- 2. HJÄLPFUNKTIONER ---

/** Visar ett generellt fel- eller framgångsmeddelande med Candle Paw-stil. */
const displayGeneralMessage = (message, isSuccess = false) => {
    if (generalMessage) {
        generalMessage.textContent = message;
        
        // Rensa stilklasser
        generalMessage.classList.remove('success-message-style', 'error-message-style', 'active');
        
        if (message) {
            generalMessage.classList.add('active'); // Visar meddelandet

            if (isSuccess) {
                generalMessage.classList.add('success-message-style');
            } else {
                generalMessage.classList.add('error-message-style');
            }
        }
    }
};

// --- 3. Validerings- och Registreringslogik ---

const handleRegistration = (event) => {
    event.preventDefault(); // Stoppar standardformulärets sändning

    displayGeneralMessage("", false); 
    
    // Hämta värden från fälten
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const gender = registerForm.querySelector('input[name="gender"]:checked'); 
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const terms = document.getElementById('terms').checked;
    
    let isValid = true;
    let errorMessage = '';

    // Fältvalidering
    
    if (name.length < 2) {
        errorMessage = 'Namn är obligatoriskt.';
        isValid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        errorMessage = 'Vänligen ange en giltig e-postadress.';
        isValid = false;
    } else if (!gender) {
        errorMessage = 'Vänligen välj ditt kön.';
        isValid = false;
    } else if (password.length < 8) {
        errorMessage = 'Lösenordet måste vara minst 8 tecken.';
        isValid = false;
    } else if (password !== confirmPassword) {
        errorMessage = 'Lösenorden matchar inte.';
        isValid = false;
    } else if (!terms) {
        errorMessage = 'Du måste acceptera Användarvillkoren.';
        isValid = false;
    }

    // Resultat av valideringen
    if (isValid) {
        // Simulerad framgång
        displayGeneralMessage(`Registrering lyckades! Välkommen, ${name}!`, true);
        
        registerForm.reset(); 
        
        // Omdirigera efter 2 sekunder (justera vid behov)
        setTimeout(() => {
             window.location.href = 'login.html'; 
        }, 2000); 

    } else {
        // Visa valideringsfel
        displayGeneralMessage(errorMessage, false); 
    }
};


// --- 4. Initialisering och Eventlyssnare ---

document.addEventListener('DOMContentLoaded', () => {
    displayGeneralMessage(""); 
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
});
