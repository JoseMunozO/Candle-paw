// ⭐️ FÖRVALDA ASSETS PER KÖN (Nödvändiga för logiken nedan) ⭐️
const DEFAULT_ASSETS = {
    MALE: 'default_male.png',
    FEMALE: 'default_female.png',
    UNKNOWN: 'default.png'
};

// --- SIMULERAD DATA: Lista över användare (Mock Data) ---
// ⭐️ Fältet 'gender' har lagts till ⭐️
const USERS_DATA = [
    // Alice: Har egen bild
    { id: 'user1', email: 'alice@example.com', name: 'Alice', gender: 'FEMALE', img: '', pass: 'pass1' },
    // Bob: Ingen bild (kommer använda default_male.png)
    { id: 'user2', email: 'bob@example.com', name: 'Bob', gender: 'MALE', img: '', pass: 'pass2' }, 
    // Carl: Ingen bild (kommer använda default_male.png)
    { id: 'user3', email: 'carl@example.com', name: 'Carl', gender: 'MALE', img: '', pass: 'pass3' },
    // David: Har egen bild
    { id: 'user4', email: 'david@example.com', name: 'David', gender: 'MALE', img: '', pass: 'pass4' },
    // Eva: Ingen bild (kommer använda default_female.png)
    { id: 'user5', email: 'eva@example.com', name: 'Eva', gender: 'FEMALE', img: '', pass: 'pass5' },
    // Frank: Okänt kön (kommer använda default.png)
    { id: 'user6', email: 'frank@example.com', name: 'Frank', gender: 'UNKNOWN', img: '', pass: 'pass6' }
];

// --- 1. Definition av HTML-elementvariabler ---
const loginForm = document.getElementById("loginForm"); 
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const createButton = document.getElementById("create-btn"); 
const userGridContainer = document.querySelector(".user-grid"); 

// Element för att visa felmeddelanden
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
 * Visar det generella felmeddelandet med exakta stilar från designen.
 */
const displayGeneralError = (message, isSuccess = false) => {
    if (generalError) {
        generalError.textContent = message;
        
        if (message) {
            generalError.classList.add('active'); 

            if (isSuccess || message.includes('Välkommen tillbaka') || message.includes('lyckades')) {
                generalError.classList.remove('error-message-style');
                generalError.classList.add('success-message-style');
            } 
            else { 
                generalError.classList.remove('success-message-style');
                generalError.classList.add('error-message-style');
            }
        } else {
            generalError.classList.remove('active', 'success-message-style', 'error-message-style'); 
        }
    }
};

const saveLastUser = (userId) => {
    localStorage.setItem('lastLoggedInUserId', userId);
};

const quickLogin = (email, name) => {
    displayError(emailError, "");
    displayError(passwordError, "");
    
    // ⭐️ BUGFIX: Säkerställer att båda input-fälten finns innan manipulation ⭐️
    if (emailInput && passwordInput) {
        emailInput.value = email;
        passwordInput.value = ''; // Rensar lösenordet
        passwordInput.focus(); // Sätter fokus på fältet
        
        displayGeneralError(`Välkommen tillbaka, ${name}! Vänligen ange ditt lösenord.`, true);
    }
};

/**
 * Logik för att välja användarens bild baserat på kön och rendera rutnätet.
 */
const renderUserGrid = () => {
    if (!userGridContainer) return;

    const lastUserId = localStorage.getItem('lastLoggedInUserId');
    
    let usersToDisplay = [...USERS_DATA];
    
    // Flyttar den senaste användaren till början
    if (lastUserId) {
        const lastUserIndex = usersToDisplay.findIndex(u => u.id === lastUserId);
        if (lastUserIndex !== -1) {
            const lastUser = usersToDisplay.splice(lastUserIndex, 1)[0];
            usersToDisplay.unshift(lastUser); 
        }
    }

    // Sparar CTA-kortet för att återinfoga det senare
    const ctaCard = userGridContainer.querySelector('.cta-card');
    userGridContainer.innerHTML = ''; 

    usersToDisplay.slice(0, 4).forEach(user => { 
        const card = document.createElement('div');
        card.classList.add('user-card');
        
        // LOGIK FÖR ATT VÄLJA BILD PER KÖN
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
    
    // Återinfogar CTA-kortet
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


/**
 * Hanterar inloggningsformulärets submit-event.
 */
const handleLogin = (e) => {
    e.preventDefault(); 
    
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    let isValid = true; 

    // 1. Rensar tidigare fel
    displayError(emailError, "");
    displayError(passwordError, "");
    displayGeneralError(""); 

    // 2. Validering av fält
    if (!email) {
        displayError(emailError, "E-postadressen är obligatorisk.");
        isValid = false;
    } else if (!email.includes('@') || !email.includes('.')) { 
         displayError(emailError, "Ange ett giltigt e-postformat.");
         isValid = false;
    }
    
    if (!password) {
        displayError(passwordError, "Lösenordet är obligatoriskt.");
        isValid = false;
    }

    // 3. Autentisering och hantering av generella fel
    if (isValid) {
        // Hittar användare som matchar email OCH lösenord i mock-datan
        const foundUser = USERS_DATA.find(u => u.email === email && u.pass === password);

        if (foundUser) {
            // LYCKAD INLOGGNING
            saveLastUser(foundUser.id);
            renderUserGrid(); 
            displayGeneralError(`Inloggning lyckades! Välkommen till CANDLE PAW, ${foundUser.name}.`, true); 
            
            // Rensar inputs efter lyckad inloggning
            emailInput.value = '';
            passwordInput.value = '';
        } else {
            // FEL: Felaktiga uppgifter
            displayGeneralError("Användare eller lösenord är felaktiga. Vänligen försök igen."); 
            passwordInput.value = ''; // Endast lösenordet rensas av säkerhetsskäl
        }
    }
};

const redirectToCreateAccount = () => {
    alert("Omdirigerar till sidan för att skapa konto..."); 
};


// --- 6. Initialisering och eventlyssnare ---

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
