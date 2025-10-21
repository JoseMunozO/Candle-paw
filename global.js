/*
==================================================
  global.js - Lógica Reutilizable para la Navegación
==================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica del Menú de Hamburguesa (Reutilizable)
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('main-nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            // Alterna la clase 'active' que el CSS utiliza para mostrar/ocultar el menú
            nav.classList.toggle('active');
            
            // Opcional: Para accesibilidad, también puedes alternar el aria-expanded
            const isExpanded = nav.classList.contains('active');
            hamburger.setAttribute('aria-expanded', isExpanded);
        });

        // Opcional: Cerrar el menú si se hace clic en un enlace (para mejor UX móvil)
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Solo si el menú está abierto, lo cierra
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Puedes añadir más lógica global (como validación de emails genérica, etc.) aquí.
});