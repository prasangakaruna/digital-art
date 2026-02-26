// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navDropdown = document.querySelector('#main-nav-dropdown');
    const body = document.body;

    if (menuToggle && navDropdown) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle aria-expanded
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle menu visibility
            navDropdown.classList.toggle('menu-open');
            menuToggle.classList.toggle('menu-toggle_active');
            body.classList.toggle('menu-open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navDropdown.contains(event.target)) {
                if (navDropdown.classList.contains('menu-open')) {
                    navDropdown.classList.remove('menu-open');
                    menuToggle.classList.remove('menu-toggle_active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    body.classList.remove('menu-open');
                }
            }
        });

        // Close menu when clicking on a link (mobile)
        const navLinks = navDropdown.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navDropdown.classList.remove('menu-open');
                    menuToggle.classList.remove('menu-toggle_active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    body.classList.remove('menu-open');
                }
            });
        });
    }
});
