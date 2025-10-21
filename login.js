// --- SIMULERAD DATA: Lista över användare (Mock Data) ---
const USERS_DATA = [
    { id: 'user1', email: 'alice@example.com', name: 'Alice', img: 'img/user1.png', pass: 'pass1' },
    { id: 'user2', email: 'bob@example.com', name: 'Bob', img: 'img/user2.png', pass: 'pass2' },
    { id: 'user3', email: 'carl@example.com', name: 'Carl', img: 'img/user3.png', pass: 'pass3' },
    { id: 'user4', email: 'david@example.com', name: 'David', img: 'img/user4.png', pass: 'pass4' },
    { id: 'user5', email: 'eva@example.com', name: 'Eva', img: 'img/user5.png', pass: 'pass5' },
    { id: 'user6', email: 'frank@example.com', name: 'Frank', img: 'img/user6.png', pass: 'pass6' }
];

// --- 1. Definition av HTML-elementvariabler ---
const loginForm = document.getElementById("loginForm"); 
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const createButton = document.getElementById("create-btn"); 
const userGridContainer = document.querySelector(".user-grid"); 

// Element för att visa fel
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const generalError = document.getElementById("general-error"); 
const formGroups = document.querySelectorAll('.form-group');


// --- 2. Hjälpfunktioner ---

const displayError = (errorElement, message) => {
    if (errorElement) {
        errorElement.textContent = message;
        const parentGroup = errorElement.closest('.form-group');

        if (message) {
            errorElement.classList.add('active'); 
            if (parentGroup) parentGroup.classList.add('error-state');
        } else {
            errorElement.classList.remove('active'); 
            if (parentGroup) parentGroup.classList.remove('error-state');
        }
    }
};

/**
 * Visar det generella felmeddelandet con los estilos exactos de la maqueta.
 * @param {string} message - Meddelandet att visa.
 * @param {boolean} isSuccess - Sant si es un mensaje de bienvenida/éxito.
 */
const displayGeneralError = (message, isSuccess = false) => {
    if (generalError) {
        generalError.textContent = message;
        
        if (message) {
            generalError.classList.add('active'); 

            // ÉXITO (Välkommen): Fondo verde pálido, Borde verde oscuro
            if (isSuccess || message.includes('Välkommen tillbaka') || message.includes('lyckades')) {
                generalError.classList.remove('error-message-style');
                generalError.classList.add('success-message-style');
            } 
            // ERROR (Fel): Fondo rojo pálido, Borde marrón oscuro
            else { 
                generalError.classList.remove('success-message-style');
                generalError.classList.add('error-message-style');
            }
        } else {
            generalError.classList.remove('active', 'success-message-style', 'error-message-style'); 
        }
    }
};

// --- (Las funciones saveLastUser, quickLogin, renderUserGrid, setupInputFocus y el manejo de Login (handleLogin) y redirección (redirectToCreateAccount) siguen IGUAL) ---

const saveLastUser = (userId) => {
    localStorage.setItem('lastLoggedInUserId', userId);
};

const quickLogin = (email, name) => {
    displayError(emailError, "");
    displayError(passwordError, "");
    
    if (emailInput) {
        emailInput.value = email;
        
        displayGeneralError(`Välkommen tillbaka, ${name}! Vänligen ange ditt lösenord.`, true);
        
        if(passwordInput) {
            passwordInput.value = ''; 
            passwordInput.focus();
        }
    }
};

const renderUserGrid = () => {
    if (!userGridContainer) return;

    const lastUserId = localStorage.getItem('lastLoggedInUserId');
    
    let usersToDisplay = [...USERS_DATA];
    
    if (lastUserId) {
        const lastUserIndex = usersToDisplay.findIndex(u => u.id === lastUserId);
        if (lastUserIndex !== -1) {
            const lastUser = usersToDisplay.splice(lastUserIndex, 1)[0];
            usersToDisplay.unshift(lastUser); 
        }
    }

    const ctaCard = userGridContainer.querySelector('.cta-card');
    userGridContainer.innerHTML = ''; 

    usersToDisplay.slice(0, 4).forEach(user => { 
        const card = document.createElement('div');
        card.classList.add('user-card');
        // Aseguramos que la imagen del avatar aparezca dentro de la tarjeta
        // Ojo: si las imágenes reales no tienen bordes circulares, tendrás que ajustar img/user1.png en tu sistema de archivos
        const userImgSrc = user.img ? user.img : 'img/default.png'; // Fallback por si falta imagen
        card.addEventListener('click', () => quickLogin(user.email, user.name));

        card.innerHTML = `
            <img src="${userImgSrc}" alt="${user.name}">
            <p>${user.name}</p>
        `;
        userGridContainer.appendChild(card);
    });
    
    if (ctaCard) {
        userGridContainer.appendChild(ctaCard);
    }
};

const setupInputFocus = () => {
    formGroups.forEach(group => {
        const input = group.querySelector('input');
        if (input) {
            input.addEventListener('focus', () => {
                group.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                group.classList.remove('focused');
            });
        }
    });
};


const handleLogin = (e) => {
    e.preventDefault(); 
    
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    let isValid = true; 

    displayError(emailError, "");
    displayError(passwordError, "");
    displayGeneralError(""); 

    if (!email) {
        displayError(emailError, "E-postadressen är obligatorisk.");
        isValid = false;
    } else if (email.length > 0 && !email.includes('@')) { 
         displayError(emailError, "Ange ett giltigt e-postformat.");
         isValid = false;
    }
    
    if (!password) {
        displayError(passwordError, "Lösenordet är obligatoriskt.");
        isValid = false;
    }

    if (isValid) {
        const foundUser = USERS_DATA.find(u => u.email === email && u.pass === password);

        if (foundUser) {
            saveLastUser(foundUser.id);
            renderUserGrid(); 
            displayGeneralError(`Inloggning lyckades! Välkommen till CANDLE PAW, ${foundUser.name}.`, true); 
            emailInput.value = '';
            passwordInput.value = '';
        } else {
            // Usa el texto exacto de tu imagen de error
            displayGeneralError("Användare eller lösenord är felaktiga. Vänligen försök igen."); 
            passwordInput.value = '';
        }
    }
};

const redirectToCreateAccount = () => {
    alert("Omdirigerar till sidan för att skapa konto..."); 
};


// --- 6. Initialisering y Eventlyssnare ---

document.addEventListener('DOMContentLoaded', () => {
    displayGeneralError(""); 
    renderUserGrid();
    setupInputFocus();
});

if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}