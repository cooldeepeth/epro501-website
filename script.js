document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navUl = document.querySelector('nav ul');

  if (navToggle && navUl) {
    navToggle.addEventListener('click', () => {
      navUl.classList.toggle('active');
    });
  }

  // Back to Top Button
  const backToTopButton = document.createElement('button');
  backToTopButton.id = 'back-to-top';
  backToTopButton.innerHTML = '&#8679;'; // Up arrow
  backToTopButton.ariaLabel = 'Back to Top';
  document.body.appendChild(backToTopButton);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Scroll Reveal Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Target elements for reveal
  const revealElements = document.querySelectorAll('.section-title, .content-list, .teacher-role, .age-column, .activity-item, .card, p:not(.hero-text):not(footer p)');
  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Stagger interactions for grids
  document.querySelectorAll('.card-grid, .age-group-grid').forEach(grid => {
    // Select direct children that are cards or age-columns
    const items = grid.querySelectorAll('.card, .age-column');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 100}ms`;
    });
  });
});
