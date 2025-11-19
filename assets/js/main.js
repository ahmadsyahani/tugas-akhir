// ====== NAV MOBILE ======
const menuToggle   = document.getElementById('menu-toggle');
const mobileMenu   = document.getElementById('mobile-menu');
const iconOpen     = document.getElementById('menu-icon-open');
const iconClose    = document.getElementById('menu-icon-close');
const mobileLinks  = document.querySelectorAll('.mobile-link');

if (menuToggle && mobileMenu && iconOpen && iconClose) {
  menuToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !isHidden);
    iconOpen.classList.toggle('hidden', !isHidden);
    iconClose.classList.toggle('hidden', isHidden);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    });
  });
}

// ====== SMOOTH SCROLL  ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').substring(1);
    const target   = document.getElementById(targetId);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ====== FOOTER YEAR ======
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ====== FORM DUMMY ======
const sendBtn    = document.getElementById('send-btn');
const formStatus = document.getElementById('form-status');

if (sendBtn && formStatus) {
  sendBtn.addEventListener('click', () => {
    formStatus.textContent = 'Terima kasih!, Dummy Message.';
  });
}

// ====== GSAP ANIMATIONS ======
window.addEventListener('load', () => {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero
  gsap.from('.hero-heading', {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });

  gsap.from('.hero-subheading', {
    y: 30,
    opacity: 0,
    delay: 0.15,
    duration: 0.9,
    ease: 'power3.out'
  });

  gsap.from('.hero-cta', {
    y: 30,
    opacity: 0,
    delay: 0.3,
    duration: 0.9,
    ease: 'power3.out'
  });

  gsap.from('.hero-visual', {
    x: 40,
    opacity: 0,
    delay: 0.25,
    duration: 1,
    ease: 'power3.out'
  });

  // Section reveal
  gsap.utils.toArray('[data-section]').forEach(section => {
    const items = section.querySelectorAll('.reveal');
    if (!items.length) return;

    gsap.from(items, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Card reveal
  gsap.utils.toArray('.reveal-card').forEach(card => {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Toolbox
const toolboxRows = document.querySelectorAll('.toolbox-row');

if (toolboxRows.length) {
  toolboxRows.forEach((row, index) => {
    const original = row.innerHTML;
    row.innerHTML = original + original;

    // Row
    const fromX = index % 2 === 0 ? 0   : -50;
    const toX   = index % 2 === 0 ? -50 : 0;

    gsap.fromTo(
      row,
      { xPercent: fromX },
      {
        xPercent: toX,
        duration: index % 2 === 0 ? 18 : 21,
        ease: 'none',
        repeat: -1
      }
    );
  });
}
});
