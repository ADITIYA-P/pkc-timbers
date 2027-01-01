document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.catalog-tab-btn');
  const productItems = document.querySelectorAll('.product-card-item');
  if (!tabButtons.length) return;

  const itemTimers = new WeakMap();

  const clearItemTimers = (item) => {
    const timers = itemTimers.get(item);
    if (timers) {
      timers.forEach(id => clearTimeout(id));
    }
    itemTimers.set(item, []);
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      const filter = btn.getAttribute('data-filter');

      productItems.forEach(item => {
        clearItemTimers(item);
        const itemCategory = item.getAttribute('data-category');
        const shouldShow = filter === 'all' || itemCategory === filter || itemCategory === 'all';

        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';

        const t1 = setTimeout(() => {
          if (shouldShow) {
            item.style.display = 'block';
            const t2 = setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 30);
            itemTimers.get(item).push(t2);
          } else {
            item.style.display = 'none';
          }
        }, 200);
        itemTimers.get(item).push(t1);
      });
    });
  });
});
