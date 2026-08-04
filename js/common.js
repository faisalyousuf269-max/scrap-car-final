// Google Translate prevention
window.googleTranslateElementInit = function() {};

(function() {
  function preventGoogleTranslate() {
    document.querySelectorAll(
      '.goog-te-banner-frame, .goog-te-banner, .goog-te-balloon-frame, ' +
      '.goog-te-combo, .goog-te-menu-frame, .goog-te-menu-value, ' +
      '#google_translate_elements, iframe[src*="translate.googleapis.com"], ' +
      '.skiptranslate, .goog-te-gadget-simple'
    ).forEach(function(el) { el.remove(); });

    document.documentElement.classList.remove('translated-ltr', 'translated-rtl');

    if (!document.body) return;

    ['goog-te-banner', 'goog-te-balloon-frame', 'goog-te-combo',
     'goog-te-menu-frame', 'goog-te-menu-value', 'skiptranslate',
     'translated-ltr', 'translated-rtl'].forEach(function(cls) {
      document.body.classList.remove(cls);
    });

    if (document.body.style.top) document.body.style.top = '';
  }

  preventGoogleTranslate();
  var observer = new MutationObserver(preventGoogleTranslate);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavbar();
  initHamburger();
  initThemeToggle();
  initLangToggle();
  initScrollReveal();
  initCustomCursor();
  initMouseGlow();
  initRippleEffect();
  initMagneticButtons();
  initTiltCards();
  initParticles();
  initFAQ();
  initTestimonialSlider();
  initCounterAnimation();
  initProgressBars();
  initModalTriggers();
  initCallButtons();
});

function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => {
      loader.style.display = 'none';
      document.body.style.overflow = '';
    }, 800);
  }, 3200);
}

function initPageTransition(targetUrl) {
  const transition = document.getElementById('page-transition');
  if (!transition) {
    window.location.href = targetUrl;
    return;
  }
  transition.classList.add('active');
  setTimeout(() => {
    window.location.href = targetUrl;
  }, 800);
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = current;
  });
}

function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.overlay');
  if (!hamburger || !mobileMenu) return;

  const toggle = () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    if (overlay) overlay.classList.toggle('show');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggle);
  if (overlay) overlay.addEventListener('click', toggle);

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', toggle);
  });
}

function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('theme') || 'light';
  applyTheme(saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(theme) {
    const icon = document.querySelector('#theme-toggle .toggle-icon');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (icon) icon.textContent = '☀';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (icon) icon.textContent = '🌙';
    }
  }
}

function initLangToggle() {
  const toggle = document.getElementById('lang-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('lang') || 'en';
  applyLang(saved);

  toggle.addEventListener('click', () => {
    const current = localStorage.getItem('lang') || 'en';
    const next = current === 'en' ? 'fr' : 'en';
    applyLang(next);
    localStorage.setItem('lang', next);
  });

  function applyLang(lang) {
    const key = toggle.getAttribute('data-i18n') || 'lang-toggle';
    if (translations && translations[lang] && translations[lang][key]) {
      toggle.innerHTML = '🌐 ' + translations[lang][key];
    } else {
      toggle.innerHTML = lang === 'en' ? '🌐 French' : '🌐 English';
    }
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations && translations[lang] && translations[lang][key] !== undefined) {
        if (translations[lang][key].indexOf('<') !== -1) {
          el.innerHTML = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations && translations[lang] && translations[lang][key] !== undefined) {
        el.placeholder = translations[lang][key];
      }
    });

    const htmlEl = document.documentElement;
    if (lang === 'fr' && translations.fr) {
      const titleKey = htmlEl.getAttribute('data-i18n-title');
      if (titleKey && translations.fr[titleKey]) {
        document.title = translations.fr[titleKey];
      }
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        const descKey = descEl.getAttribute('data-i18n');
        if (descKey && translations.fr[descKey]) {
          descEl.setAttribute('content', translations.fr[descKey]);
        }
      }
    } else if (lang === 'en') {
      const titleKey = htmlEl.getAttribute('data-i18n-title');
      if (titleKey && translations.en[titleKey]) {
        document.title = translations.en[titleKey];
      }
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        const descKey = descEl.getAttribute('data-i18n');
        if (descKey && translations.en[descKey]) {
          descEl.setAttribute('content', translations.en[descKey]);
        }
      }
    }
  }
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('stagger-children')) {
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.add('visible');
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-blur, .stagger-children').forEach(el => {
    observer.observe(el);
  });
}

function initCustomCursor() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  document.body.classList.add('custom-cursor');

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let currentTarget = null;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    if (currentTarget) {
      const rect = currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const pull = 0.08;
      ringX += ((mouseX + (cx - mouseX) * pull) - ringX) * 0.12;
      ringY += ((mouseY + (cy - mouseY) * pull) - ringY) * 0.12;
    } else {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
    }
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .btn, .card, .tilt-card, .gallery-item, .faq-question, .badge, .service-card, .vehicle-type-card, .process-step, .stat-item, .call-popup-btn, .magnetic-btn, .toggle-btn, .lang-btn, .hamburger, .nav-logo, .footer-phone-link, .testimonial-dot, .modal-close';

  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('active');
      ring.classList.add('active');
      currentTarget = el;
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('active');
      ring.classList.remove('active');
      currentTarget = null;
    });
  });

  document.addEventListener('mousedown', () => {
    dot.classList.add('clicking');
    ring.classList.add('clicking');
  });

  document.addEventListener('mouseup', () => {
    dot.classList.remove('clicking');
    ring.classList.remove('clicking');
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
}

function initMouseGlow() {
  const glow = document.querySelector('.mouse-glow');
  if (!glow) return;
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x - size / 2 + 'px';
      ripple.style.top = y - size / 2 + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translate(0, 0)';
    });
  });
}

function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    const inner = card.querySelector('.tilt-card-inner') || card;
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener('mouseleave', function() {
      inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });
}

function initParticles() {
  const container = document.querySelector('.particles-container');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px';
    p.style.animationDuration = (Math.random() * 20 + 15) + 's';
    p.style.animationDelay = (Math.random() * 20) + 's';
    container.appendChild(p);
  }
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', function() {
      const item = this.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      item.closest('.faq-container')?.querySelectorAll('.faq-item.active').forEach(el => el.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });
}

function initTestimonialSlider() {
  const sliders = document.querySelectorAll('.testimonial-slider');
  sliders.forEach(slider => {
    const track = slider.querySelector('.testimonial-track');
    const dots = slider.querySelectorAll('.testimonial-dot');
    const prev = slider.querySelector('.testimonial-prev');
    const next = slider.querySelector('.testimonial-next');
    if (!track) return;

    let current = 0;
    const slides = track.querySelectorAll('.testimonial-slide');
    const total = slides.length;
    if (total <= 1) return;

    function goTo(index) {
      current = index;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    if (dots.length) {
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => goTo(i));
      });
    }

    if (next) next.addEventListener('click', () => goTo((current + 1) % total));
    if (prev) prev.addEventListener('click', () => goTo((current - 1 + total) % total));

    setInterval(() => goTo((current + 1) % total), 5000);
  });
}

function initCounterAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target')) || 0;
        const duration = 2000;
        const start = performance.now();
        const isFloat = target !== Math.floor(target);

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;
          el.textContent = isFloat ? current.toFixed(1) : Math.floor(current) + (el.getAttribute('data-suffix') || '');
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target + (el.getAttribute('data-suffix') || '');
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.counter-value').forEach(el => observer.observe(el));
}

function initProgressBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.progress-fill');
        if (bar) {
          const width = bar.getAttribute('data-width') || '0';
          bar.style.width = width + '%';
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.progress-bar').forEach(el => observer.observe(el));
}

function initModalTriggers() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) openModal(modal);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) closeModal(this);
    });
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
  });
}

function initCallButtons() {
  document.querySelectorAll('[data-call]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var popup = document.getElementById('call-popup');
      if (popup) openModal(popup);
    });
  });
}

function openModal(modal) {
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
  }
});

document.querySelectorAll('[data-link]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const url = this.getAttribute('data-link');
    initPageTransition(url);
  });
});
