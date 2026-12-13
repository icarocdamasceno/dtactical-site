// Simple smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Navbar background on scroll
const navbar = document.querySelector('nav');
let scrollPos = 0;

window.addEventListener('scroll', () => {
  scrollPos = window.pageYOffset;
  if (scrollPos > 100) {
    navbar.style.background = 'rgba(0, 0, 0, 0.8)';
  } else {
    navbar.style.background = 'var(--secondary)';
  }
});
