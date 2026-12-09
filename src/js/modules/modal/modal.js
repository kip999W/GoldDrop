import { renderModals } from '../modal/renderModals.js';

export const initModals = () => {
  const root = document.getElementById('modals-root');
  if (!root) {
    console.warn('[MODALS] Контейнер #modals-root не найден.');
    return;
  }

  root.innerHTML = renderModals();

  document.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-modal-target]');
    if (openBtn) {
      event.preventDefault();
      const modalId = openBtn.dataset.modalTarget;
      const modal = document.getElementById(modalId);
      if (modal) modal.showModal();
      return;
    }

    const closeBtn = event.target.closest('[data-close-modal]');
    if (closeBtn) {
      const modal = closeBtn.closest('dialog');
      if (modal) 
        modal.close();

      return;
    }

    if (event.target.classList.contains('modal'))
      event.target.close();
  });
};