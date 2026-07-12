// ===================================================
// PROJECTS.JS
// Filter kategori project (All / Networking / Web)
// ===================================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {

        // Pindahin class active ke tombol yang diklik
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || filter === category) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });

    });
});