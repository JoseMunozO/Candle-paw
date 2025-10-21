// --- SIMULERAD DATA: Lista över användare i din applikation ---
// Lägg till fler användare här. CSS:en anpassar sig automatiskt.
const USERS_DATA = [
    { id: 'user1', email: 'alice@example.com', name: 'Alice', img: 'img/user1.png', pass: 'pass1' },
    { id: 'user2', email: 'bob@example.com', name: 'Bob', img: 'img/user2.png', pass: 'pass2' },
    { id: 'user3', email: 'carl@example.com', name: 'Carl', img: 'img/user3.png', pass: 'pass3' },
    { id: 'user4', email: 'david@example.com', name: 'David', img: 'img/user4.png', pass: 'pass4' },
    { id: 'user5', email: 'eva@example.com', name: 'Eva', img: 'img/user5.png', pass: 'pass5' },
    { id: 'user6', email: 'frank@example.com', name: 'Frank', img: 'img/user6.png', pass: 'pass6' }
];

// --- 1. Definition av HTML-elementvariabler (Konstanter) ---
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const createButton = document.getElementById("create-btn"); 
const userGridContainer = document.querySelector(".user-grid"); 

// Element för att visa fel
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const generalError = document.getElementById("general-error"); // Fel för inloggningsuppgifter


// --- 2. Hjälpfunktioner ---

/**
 * Visar eller döljer ett felmeddelande i ett specifikt HTML-element (in-line fel).
 */
const displayError = (errorElement, message) => {
    if (errorElement) {
        errorElement.textContent = message;
        if (message) {
            errorElement.classList.add('active'); 
        } else {
            errorElement.classList.remove('active'); 
        }
    }
};

/**
 * Visar eller döljer det generella felmeddelandet (inloggningsuppgifter eller välkomstmeddelande).
 */
const displayGeneralError = (message) => {
    if (generalError) {
        generalError.textContent = message;
        if (message) {
            generalError.classList.add('active'); 
            
            // Standardstil för Välkomstmeddelande (grön)
            generalError.style.backgroundColor = '#ddf0dd'; 
            generalError.style.color = '#4a8a4d';
            generalError.style.borderColor = '#4a8a4d';

            // Om det är ett felmeddelande (rött)
            if (message.includes('felaktiga') || message.includes('incorrectos')) { // Kollar även spansk text för säkerhets skull
                generalError.style.backgroundColor = '#fdd';
                generalError.style.color = 'var(--error-red)';
                generalError.style.borderColor = 'var(--error-red)';
            }
        } else {
            generalError.classList.remove('active'); 
        }
    }
};

// --- 3. Användarlogikfunktioner ---

/**
 * Sparar ID:t för den senast inloggade användaren i Local Storage.
 */
const saveLastUser = (userId) => {
    localStorage.setItem('lastLoggedInUserId', userId);
};

/**
 * Initierar snabbinloggning när användarkortet klickas.
 * Fyller i e-postfältet och fokuserar på lösenordsfältet.
 */
const quickLogin = (email, name) => {
    // 1. Rensa eventuella gamla fel
    displayGeneralError(""); 
    
    if (emailInput) {
        // 2. Fyll i e-postfältet
        emailInput.value = email;
        
        // 3. Visa ett välkomstmeddelande
        displayGeneralError(`Välkommen tillbaka, ${name}! Vänligen ange ditt lösenord.`);
        
        // 4. Fokusera på lösenordsfältet
        if(passwordInput) {
            passwordInput.value = ''; // Rensa lösenord för säkerhets skull
            passwordInput.focus();
        }
    }
};

/**
 * Renderar dynamiskt användarkorten och prioriterar den senast inloggade användaren.
 */
const renderUserGrid = () => {
    if (!userGridContainer) return;

    const lastUserId = localStorage.getItem('lastLoggedInUserId');
    
    // 1. Skapa en kopia av datan
    let usersToDisplay = [...USERS_DATA];
    
    // 2. Flytta den senast inloggade användaren till början
    if (lastUserId) {
        const lastUserIndex = usersToDisplay.findIndex(u => u.id === lastUserId);
        if (lastUserIndex !== -1) {
            const lastUser = usersToDisplay.splice(lastUserIndex, 1)[0];
            usersToDisplay.unshift(lastUser); 
        }
    }

    // 3. Rendera listan
    userGridContainer.innerHTML = ''; // Rensa befintligt innehåll

    usersToDisplay.forEach(user => {
        const card = document.createElement('div');
        card.classList.add('user-card');
        
        // Tilldela snabbinloggningsfunktionen vid klick
        card.addEventListener('click', () => quickLogin(user.email, user.name));

        card.innerHTML = `
            <img src="${user.img}" alt="${user.name}">
            <p>${user.name}</p>
        `;
        userGridContainer.appendChild(card);
    });
};


// --- 4. Huvudinloggningslogik ---

const handleLogin = (e) => {
    e.preventDefault(); 
    
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    let isValid = true; 

    // 1. Rensa fel
    displayError(emailError, "");
    displayError(passwordError, "");
    displayGeneralError(""); 

    // 2. Validering av tomma fält/format
    if (!email) {
        displayError(emailError, "E-postadressen är obligatorisk.");
        isValid = false;
    } else if (emailInput && !emailInput.checkValidity()) {
         displayError(emailError, "Ange ett giltigt e-postformat.");
         isValid = false;
    }
    
    if (!password) {
        displayError(passwordError, "Lösenordet är obligatoriskt.");
        isValid = false;
    }

    // 3. Simulerad Inloggningskontroll
    if (isValid) {
        // Hitta användaren i den simulerade datan
        const foundUser = USERS_DATA.find(u => u.email === email && u.pass === password);

        if (foundUser) {
            // Framgång
            console.log(`[INLOGGNING LYCKADES] Autentiserar användare: ${email}`);
            
            // ⭐️ SPARA ANVÄNDAREN och UPPDATERA RUTNÄTET
            saveLastUser(foundUser.id);
            renderUserGrid(); 
            
            alert(`Välkommen tillbaka, ${foundUser.name}!`); 
            // I en riktig app: window.location.href = '/dashboard';
        } else {
            // Felaktiga inloggningsuppgifter
            console.error("Inloggning misslyckades: Felaktiga uppgifter.");
            displayGeneralError("Användare eller lösenord är felaktiga. Vänligen försök igen.");
            
            if(passwordInput) {
                passwordInput.value = '';
            }
        }
    }
};

const redirectToCreateAccount = () => {
    console.log("Omdirigerar till /registrering...");
    alert("Omdirigerar till sidan för att skapa konto..."); 
};


// --- 5. Initialisering ---

// Se till att rutnätet renderas när sidan laddas
document.addEventListener('DOMContentLoaded', renderUserGrid);


// --- 6. Eventlyssnare ---
if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}