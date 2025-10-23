// ⭐️ ASSETS PREDETERMINADOS POR GÉNERO ⭐️
const DEFAULT_ASSETS = {
    MALE: 'default_male.png',
    FEMALE: 'default_female.png',
    UNKNOWN: 'default.png'
};

// --- SIMULERAD DATA: Lista över användare (Mock Data) ---
const USERS_DATA = [
    // La data simulada asegura que hay 5 tarjetas de usuario + 1 CTA card.
    { id: 'user1', email: 'alice@example.com', name: 'Alice', gender: 'FEMALE', img: '', pass: 'pass1' },
    { id: 'user2', email: 'bob@example.com', name: 'Bob', gender: 'MALE', img: '', pass: 'pass2' }, 
    { id: 'user3', email: 'carl@example.com', name: 'Carl', gender: 'MALE', img: '', pass: 'pass3' },
    { id: 'user4', email: 'david@example.com', name: 'David', gender: 'MALE', img: '', pass: 'pass4' },
    { id: 'user5', email: 'eva@example.com', name: 'Eva', gender: 'FEMALE', img: '', pass: 'pass5' },
    { id: 'user6', email: 'frank@example.com', name: 'Frank', gender: 'UNKNOWN', img: '', pass: 'pass6' }
];

// --- 1. Definiciones de variables ---
// Las variables se definen globalmente para que todas las funciones puedan acceder a ellas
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


// --- 2. Hjälpfunktioner (displayError, displayGeneralError, etc. se mantienen igual) ---

const saveLastUser = (userId) => {
    localStorage.setItem('lastLoggedInUserId', userId);
};

const quickLogin = (email, name) => {
    // ... (Lógica de quickLogin se mantiene) ...
};

/**
 * ⭐️ FUNCIÓN CRÍTICA: Renderizado 100% dinámico de la cuadrícula. ⭐️
 */
const renderUserGrid = () => {
    // **VALIDACIÓN CRÍTICA**: Si el contenedor no existe, salimos inmediatamente.
    if (!userGridContainer) {
        console.error("No se encontró el contenedor .user-grid. Revisa tu login.html.");
        return;
    }

    const lastUserId = localStorage.getItem('lastLoggedInUserId');
    
    let usersToDisplay = [...USERS_DATA];
    
    // Mueve el último usuario al principio
    if (lastUserId) {
        const lastUserIndex = usersToDisplay.findIndex(u => u.id === lastUserId);
        if (lastUserIndex !== -1) {
            const lastUser = usersToDisplay.splice(lastUserIndex, 1)[0];
            usersToDisplay.unshift(lastUser); 
        }
    }

    // 1. LIMPIA EL CONTENEDOR COMPLETAMENTE
    userGridContainer.innerHTML = ''; 

    // 2. Renderizar las tarjetas de usuario (máximo 4, incluyendo al último logueado)
    usersToDisplay.slice(0, 4).forEach(user => { 
        const card = document.createElement('div');
        card.classList.add('user-card');
        
        // LÓGICA DE SELECCIÓN DE IMAGEN POR GÉNERO
        let userImgSrc = user.img ? user.img : ''; 

        if (!userImgSrc || userImgSrc.trim() === '') {
            if (user.gender === 'FEMALE') {
                userImgSrc = DEFAULT_ASSETS.FEMALE;
            } else if (user.gender === 'MALE') {
                userImgSrc = DEFAULT_ASSETS.MALE;
            } else {
                userImgSrc = DEFAULT_ASSETS.UNKNOWN;
            }
        }
        
        card.addEventListener('click', () => quickLogin(user.email, user.name));

        card.innerHTML = `
            <img src="${userImgSrc}" alt="${user.name}">
            <p>${user.name}</p>
        `;
        
        userGridContainer.appendChild(card);
    });
    
    // 3. Crea y añade la CTA card al final
    const ctaCard = document.createElement('div');
    ctaCard.classList.add('user-card', 'cta-card');
    ctaCard.innerHTML = `
        <p>Bli en del av oss! Logga in nu!</p>
    `;
    userGridContainer.appendChild(ctaCard);
};

// ... (Resto de funciones: setupInputFocus, handleLogin, redirectToCreateAccount) ...

// --- 6. Inicialización y Eventlyssnare ---
// ⭐️ CRÍTICO: Asegura que se ejecuta DESPUÉS de cargar el HTML. ⭐️
document.addEventListener('DOMContentLoaded', () => {
    // Aseguramos que la cuadrícula se renderiza al cargar la página
    renderUserGrid();
    setupInputFocus();
});

if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}