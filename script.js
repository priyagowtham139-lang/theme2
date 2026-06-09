/* ══════════════════════════════════════════════
   STACKLY — BUSINESS SOLUTIONS  |  script.js
   ══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── ELEMENT REFERENCES ─── */
  const navbar        = document.getElementById('navbar');
  const hamburger     = document.getElementById('hamburger');
  const mobileMenu    = document.getElementById('mobileMenu');
  const mobileClose   = document.getElementById('mobileClose');
  const menuOverlay   = document.getElementById('menuOverlay');
  const page404       = document.getElementById('page404');
  const mainSite      = document.getElementById('mainSite');
  const mainFooter    = document.getElementById('mainFooter');
  const backHomeBtn   = document.getElementById('backHome');
  const loginBtn      = document.getElementById('loginBtn');
  const mobileLoginBtn= document.getElementById('mobileLoginBtn');
  const logoLink      = document.getElementById('logoLink');

  /* ─────────────────────────────────────────
     1. NAVBAR: SCROLL EFFECT
  ───────────────────────────────────────── */
  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ─────────────────────────────────────────
     2. HAMBURGER / MOBILE MENU
  ───────────────────────────────────────── */
  function openMobileMenu() {
    mobileMenu.classList.add('open');
    menuOverlay.classList.add('active');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('active');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMobileMenu);
  mobileClose.addEventListener('click', closeMobileMenu);
  menuOverlay.addEventListener('click', closeMobileMenu);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ─────────────────────────────────────────
     3. 404 PAGE HANDLING
  ───────────────────────────────────────── */
  function show404() {
    mainSite.style.display = 'none';
    mainFooter.style.display = 'none';
    page404.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
  }

  function showHome() {
    page404.classList.remove('active');
    mainSite.style.display = '';
    mainFooter.style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Reset active nav link
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const homeLink = document.querySelector('.nav-link[data-page="home"]');
    if (homeLink) homeLink.classList.add('active');
  }

  // Nav links (desktop) — only "home" goes home; others → 404
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      const page = link.getAttribute('data-page');
      if (page === 'home') {
        e.preventDefault();
        showHome();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      } else if (page) {
        e.preventDefault();
        show404();
      }
    });
  });

  // Mobile nav links
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', e => {
      const page = link.getAttribute('data-page');
      closeMobileMenu();
      if (page === 'home') {
        e.preventDefault();
        showHome();
      } else if (page) {
        e.preventDefault();
        show404();
      }
    });
  });

  // Footer links → 404
  document.querySelectorAll('.footer-links a, .footer-legal a').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href === '#' || link.getAttribute('data-page')) {
        e.preventDefault();
        show404();
      }
    });
  });

  // In-page service / blog / about links → 404
  document.querySelectorAll('[data-page]:not(.nav-link):not(.mob-link)').forEach(el => {
    el.addEventListener('click', e => {
      const page = el.getAttribute('data-page');
      if (page && page !== 'home') {
        e.preventDefault();
        show404();
      }
    });
  });

  // Back-to-home from 404
  backHomeBtn.addEventListener('click', showHome);

  // Logo → home
  logoLink.addEventListener('click', e => {
    if (page404.classList.contains('active')) {
      e.preventDefault();
      showHome();
    }
  });

  // Footer logo
  document.querySelectorAll('.footer-logo').forEach(fl => {
    fl.addEventListener('click', e => {
      e.preventDefault();
      showHome();
    });
  });

  // Login → home
  function loginAction(e) {
    e.preventDefault();
    showHome();
    closeMobileMenu();
  }
  loginBtn.addEventListener('click', loginAction);
  mobileLoginBtn.addEventListener('click', loginAction);

  /* ─────────────────────────────────────────
     4. SCROLL REVEAL (Intersection Observer)
  ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ─────────────────────────────────────────
     5. COUNTER ANIMATION
  ───────────────────────────────────────── */
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start);
      if (start >= target) clearInterval(timer);
    }, 16);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  /* ─────────────────────────────────────────
     6. TESTIMONIALS SLIDER
  ───────────────────────────────────────── */
  const track     = document.getElementById('testimonialsTrack');
  const prevBtn   = document.getElementById('testiPrev');
  const nextBtn   = document.getElementById('testiNext');
  const dotsWrap  = document.getElementById('testiDots');

  let currentSlide = 0;
  let slidesPerView = window.innerWidth <= 768 ? 1 : 2;

  function getCardWidth() {
    const cards = track ? track.querySelectorAll('.testi-card') : [];
    return cards.length ? cards[0].offsetWidth + 24 : 0;
  }

  function getTotalSlides() {
    const cards = track ? track.querySelectorAll('.testi-card') : [];
    return Math.max(0, cards.length - slidesPerView + 1);
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const total = getTotalSlides();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === currentSlide ? ' active' : '');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goToSlide(idx) {
    const total = getTotalSlides();
    currentSlide = Math.max(0, Math.min(idx, total - 1));
    if (track) {
      track.style.transform = `translateX(-${currentSlide * getCardWidth()}px)`;
    }
    dotsWrap && dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  prevBtn && prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn && nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  // Auto-advance
  let testiTimer = setInterval(() => goToSlide(currentSlide + 1 >= getTotalSlides() ? 0 : currentSlide + 1), 5000);

  // Pause on hover
  track && track.addEventListener('mouseenter', () => clearInterval(testiTimer));
  track && track.addEventListener('mouseleave', () => {
    testiTimer = setInterval(() => goToSlide(currentSlide + 1 >= getTotalSlides() ? 0 : currentSlide + 1), 5000);
  });

  // Touch support
  let tsX = 0;
  track && track.addEventListener('touchstart', e => { tsX = e.touches[0].clientX; });
  track && track.addEventListener('touchend', e => {
    const dx = tsX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) goToSlide(dx > 0 ? currentSlide + 1 : currentSlide - 1);
  });

  buildDots();

  window.addEventListener('resize', () => {
    slidesPerView = window.innerWidth <= 768 ? 1 : 2;
    buildDots();
    goToSlide(0);
  });

  
  /* ─────────────────────────────────────────
     8. FOOTER ACCORDION (Expandable Columns)
  ───────────────────────────────────────── */
  document.querySelectorAll('.footer-col-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      const list = toggle.nextElementSibling;

      // On desktop, keep all expanded; accordion only on mobile
      if (window.innerWidth >= 769) return;

      toggle.setAttribute('aria-expanded', String(!expanded));
      list && list.classList.toggle('expanded', !expanded);
    });
  });

  // On desktop, ensure all footer lists are expanded
  function ensureFooterDesktop() {
    if (window.innerWidth >= 769) {
      document.querySelectorAll('.footer-links').forEach(list => list.classList.add('expanded'));
      document.querySelectorAll('.footer-col-toggle').forEach(t => t.setAttribute('aria-expanded', 'true'));
    } else {
      // On mobile only first is expanded by default
      document.querySelectorAll('.footer-links').forEach((list, i) => {
        list.classList.toggle('expanded', i === 0);
      });
      document.querySelectorAll('.footer-col-toggle').forEach((t, i) => {
        t.setAttribute('aria-expanded', String(i === 0));
      });
    }
  }

  ensureFooterDesktop();
  window.addEventListener('resize', ensureFooterDesktop);

  /* ─────────────────────────────────────────
     9. ACTIVE SECTION HIGHLIGHT IN NAVBAR
  ───────────────────────────────────────── */
  const heroSection = document.getElementById('home');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.id === 'home') {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const homeLink = document.querySelector('.nav-link[data-page="home"]');
        if (homeLink) homeLink.classList.add('active');
      }
    });
  }, { threshold: 0.3 });

  heroSection && sectionObserver.observe(heroSection);

  /* ─────────────────────────────────────────
     10. TICKER: PAUSE ON HOVER
  ───────────────────────────────────────── */
  const tickerInner = document.querySelector('.ticker-inner');
  if (tickerInner) {
    tickerInner.addEventListener('mouseenter', () => tickerInner.style.animationPlayState = 'paused');
    tickerInner.addEventListener('mouseleave', () => tickerInner.style.animationPlayState = 'running');
  }

  /* ─────────────────────────────────────────
     11. HERO: PARALLAX SUBTLE EFFECT
  ───────────────────────────────────────── */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(1.08) translateY(${scrollY * 0.1}px)`;
      }
    }, { passive: true });
  }

  /* ─────────────────────────────────────────
     12. NAVBAR: HIGHLIGHT ON SCROLL TO HOME
  ───────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    if (window.scrollY < 100 && !page404.classList.contains('active')) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const homeLink = document.querySelector('.nav-link[data-page="home"]');
      if (homeLink) homeLink.classList.add('active');
    }
  }, { passive: true });

})();