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
            
            // Standardstil (Grönt för välkomstmeddelanden)
            generalError.style.backgroundColor = '#ddf0dd'; 
            generalError.style.color = '#4a8a4d';
            generalError.style.borderColor = '#4a8a4d';

            // Om det är ett felmeddelande (rött)
            if (message.includes('felaktiga') || message.includes('incorrectos')) { 
                generalError.style.backgroundColor = '#fdd';
                generalError.style.color = '#e74c3c'; 
                generalError.style.borderColor = '#e74c3c';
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
 */
const quickLogin = (email, name) => {
    displayGeneralError(""); 
    
    if (emailInput) {
        emailInput.value = email;
        displayGeneralError(`Välkommen tillbaka, ${name}! Vänligen ange ditt lösenord.`);
        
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
    
    let usersToDisplay = [...USERS_DATA];
    
    // Logik för att flytta den senast inloggade användaren till början
    if (lastUserId) {
        const lastUserIndex = usersToDisplay.findIndex(u => u.id === lastUserId);
        if (lastUserIndex !== -1) {
            const lastUser = usersToDisplay.splice(lastUserIndex, 1)[0];
            usersToDisplay.unshift(lastUser); 
        }
    }

    userGridContainer.innerHTML = ''; // Rensa befintligt innehåll

    usersToDisplay.forEach(user => {
        const card = document.createElement('div');
        card.classList.add('user-card');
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
    // ⭐️ VIKTIGT: Stoppar formuläret från att skickas på det traditionella sättet och ladda om sidan
    e.preventDefault(); 
    
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    let isValid = true; 

    // 1. Rensa fel
    displayError(emailError, "");
    displayError(passwordError, "");
    displayGeneralError(""); 

    // 2. Validering av fält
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

    // 3. Simulerad Autentisering
    if (isValid) {
        const foundUser = USERS_DATA.find(u => u.email === email && u.pass === password);

        if (foundUser) {
            // Framgång
            saveLastUser(foundUser.id);
            renderUserGrid(); 
            alert(`Välkommen tillbaka, ${foundUser.name}!`); 
            // I en riktig app: window.location.href = '/dashboard';
        } else {
            // Felaktiga inloggningsuppgifter (Visar det röda felmeddelandet)
            displayGeneralError("Användare eller lösenord är felaktiga. Vänligen försök igen.");
            
            if(passwordInput) {
                passwordInput.value = '';
            }
        }
    }
};

const redirectToCreateAccount = () => {
    alert("Omdirigerar till sidan för att skapa konto..."); 
};


// --- 5. Initialisering och Eventlyssnare ---

// Se till att rutnätet renderas när sidan laddas
document.addEventListener('DOMContentLoaded', renderUserGrid);

// Lägg till eventlyssnaren på formuläret för att hantera submit
if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
} else {
    // Felsökningsmeddelande om ID inte hittas (syns i webbläsarkonsolen)
    console.error("FEL: Kunde inte hitta elementet med ID 'loginForm'. Kontrollera din HTML.");
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}