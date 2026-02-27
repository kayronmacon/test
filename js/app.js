/* ============================================================
   APP.JS — main entry point
   ============================================================ */

'use strict';

// ── DOM refs ────────────────────────────────────────────────
const navbar      = document.getElementById('navbar');
const burger      = document.getElementById('nav-burger');
const navLinks    = document.getElementById('nav-links');
const backToTop   = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const formStatus  = document.getElementById('form-status');
const yearEl      = document.getElementById('year');


// ── Year ────────────────────────────────────────────────────
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ── Navbar scroll shadow ────────────────────────────────────
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  backToTop.classList.toggle('visible', window.scrollY > 400);
  backToTop.hidden = window.scrollY <= 400;
}, { passive: true });


// ── Mobile burger menu ──────────────────────────────────────
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Close nav on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});


// ── Back to top ─────────────────────────────────────────────
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ── Intersection Observer — card animations ─────────────────
const animateTargets = document.querySelectorAll('[data-animate]');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  animateTargets.forEach(el => io.observe(el));
} else {
  // Fallback: show all immediately
  animateTargets.forEach(el => el.classList.add('visible'));
}


// ── Contact form ─────────────────────────────────────────────
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    clearErrors();

    const data = {
      name:    contactForm.cf_name?.value.trim(),
      email:   contactForm.cf_email?.value.trim(),
      message: contactForm.cf_message?.value.trim(),
    };

    // Client-side validation
    let valid = true;
    if (!data.name) {
      showError('cf-name', 'Name is required.');
      valid = false;
    }
    if (!data.email || !isValidEmail(data.email)) {
      showError('cf-email', 'Enter a valid email address.');
      valid = false;
    }
    if (!data.message) {
      showError('cf-message', 'Message cannot be empty.');
      valid = false;
    }
    if (!valid) return;

    // Simulate async submit (replace with real fetch/API call)
    const btn = contactForm.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    try {
      await fakeSend(data);
      setFormStatus('Message sent! We\'ll be in touch soon.', 'success');
      contactForm.reset();
    } catch {
      setFormStatus('Something went wrong. Please try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send Message';
    }
  });
}

/** Fake async send — replace with your real endpoint */
function fakeSend(data) {
  console.log('Form data:', data);
  return new Promise((resolve, reject) => {
    setTimeout(() => (Math.random() > 0.1 ? resolve() : reject()), 800);
  });
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add('invalid');
  const errEl = field.parentElement?.querySelector('.field-error');
  if (errEl) errEl.textContent = message;
}

function clearErrors() {
  contactForm.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  contactForm.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  setFormStatus('', '');
}

function setFormStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className = 'form-status' + (type ? ' ' + type : '');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// ── Gallery lightbox (minimal) ───────────────────────────────
document.querySelectorAll('.gallery__item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;
    openLightbox(img.src, img.alt);
  });
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      item.click();
    }
  });
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');
});

function openLightbox(src, alt) {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', alt || 'Image preview');
  overlay.innerHTML = `
    <div class="lightbox-box">
      <button class="lightbox-close" aria-label="Close">&times;</button>
      <img src="${src}" alt="${alt || ''}" />
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const close = () => {
    overlay.remove();
    document.body.style.overflow = '';
  };

  overlay.querySelector('.lightbox-close').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
  });

  // Inject minimal lightbox styles once
  if (!document.getElementById('lightbox-style')) {
    const s = document.createElement('style');
    s.id = 'lightbox-style';
    s.textContent = `
      .lightbox-overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;z-index:9999;padding:1rem;animation:lb-in .2s ease}
      @keyframes lb-in{from{opacity:0}to{opacity:1}}
      .lightbox-box{position:relative;max-width:90vw;max-height:90vh}
      .lightbox-box img{display:block;max-width:100%;max-height:85vh;border-radius:.75rem;box-shadow:0 12px 40px rgba(0,0,0,.7)}
      .lightbox-close{position:absolute;top:-.75rem;right:-.75rem;width:2rem;height:2rem;border-radius:9999px;border:none;background:#6366f1;color:#fff;font-size:1.2rem;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center}
    `;
    document.head.appendChild(s);
  }
}
