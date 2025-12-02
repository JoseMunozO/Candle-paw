document.addEventListener('DOMContentLoaded', () => {
    // --- HAMBURGUESA NAVBAR ---
    const hamburger = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('#main-nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active'); // Abre/cierra navbar
        });

        // Opcional: cerrar navbar al hacer clic en cualquier enlace
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                }
            });
        });
    }
});
