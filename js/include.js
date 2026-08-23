// Loads the shared header + footer into every page and wires up nav behavior.
// Pages must include: <div id="site-header"></div> ... <div id="site-footer"></div>
// and set <body data-page="home|about|products|estimator|gallery|contact"> for active-link state.

document.addEventListener('DOMContentLoaded', () => {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  const currentPage = document.body.getAttribute('data-page') || '';

  
  // Header and footer are now inlined. Just run initialization.
  const init = () => {

    // Mark active nav link
    if (currentPage) {
      const activeLink = document.querySelector(`.nav-link[data-nav="${currentPage}"]`);
      if (activeLink) activeLink.classList.add('active');
    }

    // Navbar scroll state (header now exists in DOM)
    const navbar = document.querySelector('.navbar');
    const handleScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 40) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('navbar-transparent');
      } else {
        navbar.classList.remove('navbar-scrolled');
        navbar.classList.add('navbar-transparent');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Close mobile menu after a nav link is tapped
    document.querySelectorAll('#navbarNav .nav-link, #navbarNav .dropdown-item').forEach(link => {
      link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
          bsCollapse.hide();
        }
      });
    });


    // Let the rest of the page (main.js) know partials are ready
    document.dispatchEvent(new CustomEvent('partialsLoaded'));
  };
  init();

});
