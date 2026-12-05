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

    // Navbar scroll state
    const navbar = document.querySelector('.navbar');
    const handleScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 30) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('navbar-transparent');
      } else {
        navbar.classList.remove('navbar-scrolled');
        navbar.classList.add('navbar-transparent');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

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
