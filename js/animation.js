// ===================================================
// ANIMATION.JS
// Scroll-reveal pake class .fade & .fade.show (dari style.css)
// ===================================================

// Kasih delay bertahap ke card yang satu grid, biar muncul gantian
document.querySelectorAll('.skills-grid, .projects-grid').forEach(grid => {
    grid.querySelectorAll('.fade').forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Observer: begitu elemen 15% keliatan di layar, tambahin class 'show'
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            fadeObserver.unobserve(entry.target); // animasinya sekali doang, gak ngulang tiap scroll
        }
    });
}, {
    root: null,
    threshold: 0.15
});

document.querySelectorAll('.fade').forEach(el => {
    fadeObserver.observe(el);
});