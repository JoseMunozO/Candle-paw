/*
==================================================
  global.js - Återanvändbar logik för navigering
==================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Logik för hamburgermeny (Återanvändbar)
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('main-nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            // Växlar 'active'-klassen som CSS använder för att visa/dölja menyn
            nav.classList.toggle('active');
            
            // Valfritt: För tillgänglighet kan du även växla aria-expanded
            const isExpanded = nav.classList.contains('active');
            hamburger.setAttribute('aria-expanded', isExpanded);
        });

        // Valfritt: Stäng menyn om en länk klickas (för bättre mobil UX)
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Stänger menyn endast om den är öppen
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Du kan lägga till mer global logik här (t.ex. generisk e-postvalidering)
});
