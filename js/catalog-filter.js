document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.catalog-tab-btn');
  const productItems = document.querySelectorAll('.product-card-item');
  if (!tabButtons.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      productItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          if (filter === 'all' || itemCategory === filter || itemCategory === 'all') {
            item.style.display = 'block';
            setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
          } else {
            item.style.display = 'none';
          }
        }, 300);
      });
    });
  });
});
