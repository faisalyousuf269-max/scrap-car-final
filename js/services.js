document.addEventListener('DOMContentLoaded', () => {
  initServiceCardModals();
});

function initServiceCardModals() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) openModal(modal);
      }
    });
  });
}
