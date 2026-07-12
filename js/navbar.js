// navbar hamburger menu toggle

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// buka/tutup menu pas hamburger di klik

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// otomatis nutuo menu pas salah satu link di klik

navLinks.forEach (link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

//otomatis nutup menu kalau klik diluar navbar

document.addEventListener('click', (e) => {
    const isClickInsideNavbar = navbar.contains(e.target);

    if (!isClickInsideNavbar && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// nutup menu kalo tekan tombol escape

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});