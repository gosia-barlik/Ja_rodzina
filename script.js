const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 18);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const seasonalBranches = [...document.querySelectorAll('.seasonal-branch[data-season="jesien"], .seasonal-branch[data-season="zima"]')];
if (seasonalBranches.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hero = document.querySelector('.hero');
  let activeBranch = 0;

  window.setInterval(() => {
    seasonalBranches[activeBranch].classList.remove('is-active');
    activeBranch = (activeBranch + 1) % seasonalBranches.length;
    const nextBranch = seasonalBranches[activeBranch];
    nextBranch.classList.add('is-active');
    hero.dataset.season = nextBranch.dataset.season;
  }, 10000);
}

const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
} else {
  items.forEach((item) => item.classList.add('visible'));
}
