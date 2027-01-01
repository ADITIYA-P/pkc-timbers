document.addEventListener('DOMContentLoaded', () => {

  // 1. Intersection Observer for scroll reveal animations (respects prefers-reduced-motion)
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    animatedEls.forEach(el => el.classList.add('animate-visible'));
  } else if (animatedEls.length) {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    animatedEls.forEach(el => observer.observe(el));

    // Reveal-safe fallback for elements already in viewport
    window.setTimeout(() => {
      document.querySelectorAll('.animate-on-scroll:not(.animate-visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('animate-visible');
          observer.unobserve(el);
        }
      });
    }, 1200);
  }

  // 2. Smooth scroll for in-page anchor links only (e.g. #products on the current page)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length < 2) return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 3. WhatsApp inquiry buttons (data-product attribute drives the message)
  const targetPhone = '919787311442';
  const openWhatsApp = (message) => {
    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  document.querySelectorAll('.whatsapp-inquire-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const productName = this.getAttribute('data-product') || 'your materials';
      const msg = `Hello PKC Timbers, I am browsing your showroom catalog online and would like to inquire about current pricing, bulk offers, and delivery times for "${productName}". Please guide me.`;
      openWhatsApp(msg);
    });
  });

  // 4. Dynamic copyright year
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('.copyright-year').forEach(el => {
    el.textContent = currentYear;
  });
});
