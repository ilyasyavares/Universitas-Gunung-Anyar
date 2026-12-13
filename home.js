/* Interaksi bersama: navigasi aktif, menu seluler, smooth scroll, scroll reveal, counter, dan newsletter. */
(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 0. Tandai tautan navigasi aktif secara otomatis */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navAliasMap = {
    'detail-fasilitas.html': 'fasilitas.html',
    'berita-detail.html': 'berita.html',
    'formulir-kunjungan.html': 'kunjungan-kampus.html'
  };
  const targetPage = navAliasMap[currentPage] || currentPage;

  document.querySelectorAll('#desktop-nav a, #mobile-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    const isActive = href === targetPage;
    link.classList.toggle('text-crimson', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  /* 1. Toggle menu navigasi seluler */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  const setMenuState = (open) => {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('hidden');
      setMenuState(isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  /* 2. Efek bayangan header & tombol kembali ke atas */
  const siteHeader = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');

  const onScroll = () => {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('shadow-md', y > 24);
    }
    if (backToTop) {
      const visible = y > 420;
      backToTop.classList.toggle('opacity-0', !visible);
      backToTop.classList.toggle('translate-y-4', !visible);
      backToTop.classList.toggle('pointer-events-none', !visible);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 3. Smooth scroll untuk anchor link & tombol back-to-top */
  const scrollToTarget = (top) => {
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  if (backToTop) {
    backToTop.addEventListener('click', () => scrollToTarget(0));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const headerOffset = siteHeader ? siteHeader.offsetHeight + 16 : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      scrollToTarget(Math.max(0, top));
    });
  });

  /* 4. Animasi scroll-reveal elemen */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    revealNodes.forEach((el) => revealObserver.observe(el));
  }

  /* 5. Animasi hitung angka statistik */
  const counters = document.querySelectorAll('[data-count]');
  const renderCount = (el, val) => {
    const formatted = el.dataset.format === 'grouped'
      ? new Intl.NumberFormat('id-ID').format(val)
      : String(val);
    el.textContent = `${formatted}${el.dataset.suffix || ''}`;
  };

  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      renderCount(el, Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach((el) => renderCount(el, Number(el.dataset.count)));
  } else {
    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.45 });

    counters.forEach((el) => countObserver.observe(el));
  }

  /* 6. Formulir newsletter footer */
  const newsletterForm = document.getElementById('footer-newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');
  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email) return;
      newsletterStatus.textContent = `Terima kasih! Pembaruan info PMB akan dikirimkan ke ${email}.`;
      newsletterForm.reset();
    });
  }
})();
