document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  if (!lightbox || !lightboxImg || !closeBtn) return;

  const items = Array.from(document.querySelectorAll('.gallery-item'));
  if (!items.length) return;

  let currentIndex = -1;
  let lastFocusedEl = null;

  const showImage = (index) => {
    const normalized = (index + items.length) % items.length;
    currentIndex = normalized;
    const item = items[normalized];
    const img = item.querySelector('img');
    lightboxImg.src = item.getAttribute('data-full') || (img ? img.src : '');
    lightboxImg.alt = img ? img.alt : 'Gallery image';
  };

  const open = (index) => {
    lastFocusedEl = document.activeElement;
    showImage(index);
    lightbox.classList.add('active');
    closeBtn.focus();
  };

  const close = () => {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
    currentIndex = -1;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  items.forEach((item, index) => {
    if (!item.hasAttribute('tabindex')) item.setAttribute('tabindex', '0');
    if (!item.hasAttribute('role')) item.setAttribute('role', 'button');

    item.addEventListener('click', () => open(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(index);
      }
    });
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    else if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
  });
});
