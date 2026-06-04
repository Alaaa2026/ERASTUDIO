/* ERA Studio — Main Scripts */

/* ============================================================
   Scroll Reveal
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ============================================================
   Navigation — scroll behavior
   ============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 64);
}, { passive: true });

/* ============================================================
   Navigation — mobile toggle
   ============================================================ */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

function openNav() {
  navLinks.classList.add('open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close navigation menu');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation menu');
  if (waModal && waModal.hasAttribute('hidden')) {
    document.body.style.overflow = '';
  }
}

navToggle.addEventListener('click', () => {
  navLinks.classList.contains('open') ? closeNav() : openNav();
});

navLinks.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('click', (event) => {
  if (!navLinks.classList.contains('open')) return;
  if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) {
    closeNav();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeNav();
}, { passive: true });

/* ============================================================
   Hero — sparkle particles
   ============================================================ */
const sparkleContainer = document.getElementById('sparkleContainer');
const SPARKLE_COUNT = 20;

for (let i = 0; i < SPARKLE_COUNT; i++) {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.setProperty('--size',     `${7 + Math.random() * 11}px`);
  sparkle.style.setProperty('--duration', `${3.5 + Math.random() * 4.5}s`);
  sparkle.style.setProperty('--delay',    `${Math.random() * 7}s`);
  sparkle.style.left = `${4 + Math.random() * 92}%`;
  sparkle.style.top  = `${8 + Math.random() * 82}%`;
  sparkleContainer.appendChild(sparkle);
}

/* ============================================================
   WhatsApp Modal
   ============================================================ */
const waModal    = document.getElementById('waModal');
const waBackdrop = document.getElementById('waBackdrop');
const waClose    = document.getElementById('waClose');

function openModal() {
  waModal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  waClose.focus();
}

function closeModal() {
  waModal.setAttribute('hidden', '');
  if (!navLinks.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

['whatsappBtn', 'whatsappBtnAbout', 'whatsappBtnNav', 'waFloat', 'footerBookNow'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openModal);
});

waClose.addEventListener('click', closeModal);
waBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !waModal.hasAttribute('hidden')) {
    closeModal();
  }
});

/* ============================================================
   Side Navigation — active section tracking
   ============================================================ */
const sideNavLinks = document.querySelectorAll('.side-nav__link');

// rootMargin shrinks the detection zone to a band around 40-50% from the top.
// threshold: 0 fires as soon as any pixel of a section enters the band —
// reliable even for short sections like Contact.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        sideNavLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

document.querySelectorAll('section[id]').forEach((section) => {
  sectionObserver.observe(section);
});

/* ============================================================
   Smooth scroll — offset for fixed nav
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    closeNav();

    const navHeight = nav.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});
