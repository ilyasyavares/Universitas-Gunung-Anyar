const menuButton = document.querySelector('.menu');
const mainNav = document.querySelector('header nav');
const pageName = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('header nav a').forEach((link) => {
  if (link.getAttribute('href') === pageName) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

if (menuButton && mainNav) {
  menuButton.innerHTML = '<span></span><span></span><span></span>';
  menuButton.setAttribute('aria-label', 'Buka menu');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuButton.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Buka menu');
    });
  });
}
