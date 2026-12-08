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
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}
