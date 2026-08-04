document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initGalleryLightbox();
  initHeroBgParallax();
  initHeroParticles();
});

function initTypingEffect() {
  const el = document.querySelector('.hero-description');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  el.classList.add('typing-text');
  let i = 0;
  const speed = 30;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      el.classList.remove('typing-text');
    }
  }
  setTimeout(type, 1000);
}

function initHeroBgParallax() {
  const bg = document.getElementById('hero-bg-image');
  if (!bg) return;

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  let isMobile = window.innerWidth <= 768;

  const ro = new ResizeObserver(() => { isMobile = window.innerWidth <= 768; });
  ro.observe(document.documentElement);

  document.addEventListener('mousemove', (e) => {
    if (isMobile) return;
    const xp = (e.clientX / window.innerWidth - 0.5) * 2;
    const yp = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseX = xp * 12;
    mouseY = yp * 8;
  });

  function animate() {
    if (!isMobile) {
      currentX += (mouseX - currentX) * 0.03;
      currentY += (mouseY - currentY) * 0.03;
    } else {
      currentX = 0;
      currentY = 0;
    }
    bg.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(animate);
  }
  animate();
}

function initHeroParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const count = window.innerWidth < 768 ? 12 : 28;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(p);
  }
}

function initGalleryLightbox() {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
      const overlay = this.querySelector('.gallery-item-overlay');
      const title = overlay ? overlay.textContent.trim() : 'Vehicle Image';
      const img = this.querySelector('img');
      const imgSrc = img ? img.getAttribute('src') : '';

      const modal = document.createElement('div');
      modal.className = 'modal-overlay';
      modal.innerHTML = `
        <div class="modal-content" style="max-width:800px;padding:24px;">
          <button class="modal-close">&times;</button>
          ${imgSrc ? `<img src="${imgSrc}" alt="${title}" style="width:100%;border-radius:var(--radius-lg);min-height:400px;object-fit:cover;">` : '<div class="img-placeholder" style="min-height:400px;">Vehicle Image</div>'}
          <h3 style="margin-top:16px;">${title}</h3>
        </div>
      `;
      document.body.appendChild(modal);
      setTimeout(() => modal.classList.add('open'), 10);
      modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('open');
        setTimeout(() => modal.remove(), 400);
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('open');
          setTimeout(() => modal.remove(), 400);
        }
      });
      document.body.style.overflow = 'hidden';
    });
  });
}
