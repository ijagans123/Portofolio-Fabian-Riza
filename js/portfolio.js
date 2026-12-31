'use strict';

const nav = document.querySelector('.nav');
const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
const mobile = window.matchMedia('(max-width: 780px)');

function closeMenu(returnFocus = false) {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  if (returnFocus && mobile.matches) menu.focus();
}
function updateMenuMode() {
  menu.hidden = !mobile.matches;
  closeMenu();
}
nav.classList.add('enhanced');
updateMenuMode();
mobile.addEventListener('change', updateMenuMode);
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
});

const toolbar = document.querySelector('.project-toolbar');
const filters = Array.from(document.querySelectorAll('[data-filter]'));
const cards = Array.from(document.querySelectorAll('.project-card'));
const count = document.getElementById('project-count');

function showProjects(filter) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  let visible = 0;
  cards.forEach(card => {
    const match = filter === 'all' || card.dataset.category.split(' ').includes(filter);
    card.hidden = !match;
    if (match) visible += 1;
  });
  count.textContent = visible + ' of ' + cards.length + ' projects';
}
toolbar.hidden = false;
showProjects('all');
filters.forEach(button => button.addEventListener('click', () => showProjects(button.dataset.filter)));
document.getElementById('year').textContent = String(new Date().getFullYear());
