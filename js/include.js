// PKC Timbers & Hardwares - Navigation & Partial Initialization
// Sets active link from <body data-page="...">, manages navbar scroll state, and handles mobile menu close

document.addEventListener('DOMContentLoaded', () => {
  const currentPage = document.body.getAttribute('data-page') || '';

  const init = () => {
    // Mark active nav link
    if (currentPage) {
      const activeLink = document.querySelector(`.nav-link[data-nav="${currentPage}"]`);
      if (activeLink) activeLink.classList.add('active');
    }

    // Navbar scroll state (rAF-throttled, only mutates DOM when state changes)
    const navbar = document.querySelector('.navbar');
    let wasScrolled = null;
    let ticking = false;

    const updateNavbarState = () => {
      ticking = false;
      if (!navbar) return;
      const isScrolled = window.scrollY > 30;
      if (isScrolled === wasScrolled) return;
      wasScrolled = isScrolled;
      navbar.classList.toggle('navbar-scrolled', isScrolled);
      navbar.classList.toggle('navbar-transparent', !isScrolled);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbarState);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateNavbarState();

    // Close mobile menu after a nav link is tapped (skip dropdown toggles like Materials)
    document.querySelectorAll('#navbarNav .nav-link:not(.dropdown-toggle), #navbarNav .dropdown-item').forEach(link => {
      link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
            bsCollapse.hide();
          } else {
            navbarCollapse.classList.remove('show');
          }
        }
      });
    });

    // Dispatch event for other scripts
    document.dispatchEvent(new CustomEvent('partialsLoaded'));
  };

  init();
});
