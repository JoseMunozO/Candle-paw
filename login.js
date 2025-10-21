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
 * Visar det generella felmeddelandet med mjukare färger (ajustado para bajo contraste).
 */
const displayGeneralError = (message) => {
    if (generalError) {
        generalError.textContent = message;
        if (message) {
            generalError.classList.add('active'); 
            
            // ÉXITO (Välkommen) - Ajustado para ser más oscuro y armonizar con la caja verde oliva
            generalError.style.backgroundColor = '#c2d1c2'; // Fondo verde oliva pálido
            generalError.style.color = '#4a614a';           // Texto verde oliva oscuro
            generalError.style.borderColor = '#4a614a';     // Borde verde oliva oscuro
            generalError.style.boxShadow = '1px 1px 6px rgba(0, 0, 0, 0.15)'; 

            // OM det är ett felmeddelande (rött) - Ajustado a coral suave
            if (message.includes('felaktiga') || message.includes('incorrectos')) { 
                generalError.style.backgroundColor = '#e0c189'; // Coral/Beige suave
                generalError.style.color = '#6b4f4f';           // Texto marrón oscuro
                generalError.style.borderColor = '#6b4f4f';     // Borde marrón oscuro
            }
        } else {
            generalError.classList.remove('active'); 
        }
    }
};

// --- 3. Användarlogikfunktioner ---

const saveLastUser = (userId) => {
    localStorage.setItem('lastLoggedInUserId', userId);
};

const quickLogin = (email, name) => {
    displayGeneralError(""); 
    
    if (emailInput) {
        emailInput.value = email;
        displayGeneralError(`Välkommen tillbaka, ${name}! Vänligen ange ditt lösenord.`);
        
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

    userGridContainer.innerHTML = ''; 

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
    // ⭐️ KRITISK RAD: Detta stoppar formuläret från att ladda om sidan!
    e.preventDefault(); 
    
    console.log("Formulärhanteraren körs. Sidan ska INTE laddas om.");

    if (!emailInput || !passwordInput) {
        console.error("Fel: E-post- eller lösenordsfältet hittades inte.");
        displayGeneralError("Ett internt fel uppstod. Kontrollera webbläsarkonsolen.");
        return; 
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    let isValid = true; 

    // 1. Rensa fel
    displayError(emailError, "");
    displayError(passwordError, "");
    displayGeneralError(""); 

    // 2. Validering av fält (om de är tomma)
    if (!email) {
        displayError(emailError, "E-postadressen är obligatorisk.");
        isValid = false;
    } else if (!emailInput.checkValidity()) {
         displayError(emailError, "Ange ett giltigt e-postformat.");
         isValid = false;
    }
    
    if (!password) {
        displayError(passwordError, "Lösenordet är obligatoriskt.");
        isValid = false;
    }

    // 3. Simulerad Autentisering (om valideringen lyckas)
    if (isValid) {
        const foundUser = USERS_DATA.find(u => u.email === email && u.pass === password);

        if (foundUser) {
            // Framgång
            saveLastUser(foundUser.id);
            renderUserGrid(); 
            alert(`Välkommen tillbaka, ${foundUser.name}!`); // Eller omdirigera
        } else {
            // Felaktiga inloggningsuppgifter (Visar det mjuka röda felmeddelandet i rutan)
            console.warn("Inloggning misslyckades: Felaktiga uppgifter.");
            displayGeneralError("Användare eller lösenord är felaktiga. Vänligen försök igen.");
            
            // Rensa lösenordsfältet efter ett misslyckat försök
            passwordInput.value = '';
        }
    }
};

const redirectToCreateAccount = () => {
    alert("Omdirigerar till sidan för att skapa konto..."); 
};


// --- 5. Initialisering och Eventlyssnare ---

document.addEventListener('DOMContentLoaded', renderUserGrid);

// Lägg till eventlyssnaren PÅ FORMULÄRET
if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
    console.log("Eventlyssnare för 'submit' på #loginForm är aktiverad.");
} else {
    console.error("KRITISKT FEL: Kunde inte hitta elementet med ID 'loginForm'. Kontrollera din HTML.");
}

if (createButton) {
    createButton.addEventListener("click", redirectToCreateAccount);
}