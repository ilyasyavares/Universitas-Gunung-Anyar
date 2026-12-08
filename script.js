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

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = document.querySelectorAll(
  'main > section, .cards > article, .news-cards > article, .quality-grid > a'
);

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  revealItems.forEach((item, index) => {
    item.classList.add('scroll-reveal');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    revealObserver.observe(item);
  });
}

const counters = document.querySelectorAll('.numbers-grid [data-count]');
const renderCount = (element, value) => {
  const formatted = element.dataset.format === 'grouped'
    ? new Intl.NumberFormat('id-ID').format(value)
    : String(value);
  element.textContent = `${formatted}${element.dataset.suffix || ''}`;
};

const animateCount = (element) => {
  const target = Number(element.dataset.count);
  const duration = 3000;
  const startTime = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    renderCount(element, Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (motionPreference.matches || !('IntersectionObserver' in window)) {
  counters.forEach((counter) => renderCount(counter, Number(counter.dataset.count)));
} else {
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((counter) => countObserver.observe(counter));
}
