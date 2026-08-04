document.addEventListener('DOMContentLoaded', () => {
  initPhonePulse();
});

function initPhonePulse() {
  const btn = document.querySelector('.contact-phone-btn');
  if (!btn) return;
  setInterval(() => {
    btn.style.transform = 'scale(1.03)';
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
    }, 200);
  }, 3000);
}
