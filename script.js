/* ============================================
   BHUTAN TRAVELS — script.js
   ============================================ */

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- MOBILE BURGER MENU ----
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- CONTACT FORM ----
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // Show toast
  toast.classList.add('show');
  form.reset();
  setTimeout(() => toast.classList.remove('show'), 4000);
});

// ---- SCROLL REVEAL (lightweight AOS-like) ----
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.style.getPropertyValue('--delay') || '0s';
      entry.target.style.transitionDelay = delay;
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add base reveal styles and observe target elements
const style = document.createElement('style');
style.textContent = `
  [data-aos] {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  [data-aos].revealed {
    opacity: 1;
    transform: translateY(0);
  }
  .about-image-col, .about-text-col {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .about-image-col.revealed, .about-text-col.revealed {
    opacity: 1;
    transform: translateY(0);
  }
  .g-item {
    opacity: 0;
    transform: scale(0.97);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .g-item.revealed {
    opacity: 1;
    transform: scale(1);
  }
  .exp-item {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .exp-item.revealed {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

document.querySelectorAll('[data-aos], .about-image-col, .about-text-col, .g-item, .exp-item')
  .forEach(el => revealObserver.observe(el));

// Stagger gallery items
document.querySelectorAll('.g-item').forEach((item, i) => {
  item.style.setProperty('--delay', `${i * 0.1}s`);
});

// Stagger exp items
document.querySelectorAll('.exp-item').forEach((item, i) => {
  item.style.setProperty('--delay', `${i * 0.12}s`);
});

// About columns stagger
const aboutCols = document.querySelectorAll('.about-image-col, .about-text-col');
aboutCols[0] && (aboutCols[0].style.transitionDelay = '0s');
aboutCols[1] && (aboutCols[1].style.transitionDelay = '0.2s');

// ---- ACTIVE NAV LINK HIGHLIGHTING ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    a.style.opacity = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--gold-light)';
      a.style.opacity = '1';
    }
  });
}, { passive: true });

// ---- PARALLAX HERO ----
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (heroBg && window.scrollY < window.innerHeight) {
    heroBg.style.transform = `scale(1.08) translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

// ---- IMAGE FALLBACK (in case of missing images) ----
// Beautiful gradient placeholders keyed by alt text
const palettes = [
  ['#2D4A3E', '#C9A84C'],
  ['#8B3A2A', '#E8C97A'],
  ['#1A120B', '#8B3A2A'],
  ['#4A3728', '#C9A84C'],
  ['#2D4A3E', '#F5EFE0'],
];

document.querySelectorAll('img').forEach((img, i) => {
  img.addEventListener('error', function() {
    const [c1, c2] = palettes[i % palettes.length];
    const canvas = document.createElement('canvas');
    canvas.width = 800; canvas.height = 600;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 800, 600);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 600);
    // Draw placeholder text
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = 'bold 28px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('🏔 Bhutan Travels', 400, 290);
    ctx.font = '16px Georgia';
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillText(this.alt || 'Beautiful Bhutan', 400, 330);
    this.src = canvas.toDataURL();
    this.onerror = null;
  });
});

console.log('🏔️ Bhutan Travels — Land of the Thunder Dragon loaded.');
