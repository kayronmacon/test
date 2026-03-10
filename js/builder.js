/* ============================================================
   PAGEFORGE BUILDER — builder.js
   Block definitions (ported from Peerless modules) + builder logic
   ============================================================ */
'use strict';

/* ── Audio feedback ────────────────────────────────────────────────────── */
function playBlockSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.22);
    osc.onended = () => ctx.close();
  } catch (_) { /* AudioContext unavailable */ }
}

/* ── Block thumbnail helpers ────────────────────────────────────────────── */
/* Returns an <img> whose src is the SVG encoded as a data URI.
   This makes every palette thumbnail a proper image element that can later
   be swapped for a real screenshot by updating the src attribute. */
function makeSVG(content) {
  const svg = `<svg viewBox="0 0 44 30" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
  return `<img src="data:image/svg+xml,${encodeURIComponent(svg)}" width="44" height="30" alt="" style="display:block;width:100%;height:100%;object-fit:cover;" />`;
}

/* ── Block Definitions ─────────────────────────────────────────────────── */
const BLOCKS = [
  /* ───── Hero ───────────────────────────────────────────────────────── */
  {
    id: 'hero-banner',
    name: 'Hero Banner',
    category: 'Hero',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="3" y="5" width="11" height="1.5" rx=".75" fill="#f64f59" opacity=".8"/>
      <rect x="3" y="9" width="20" height="3.5" rx=".5" fill="#fff" opacity=".55"/>
      <rect x="3" y="15" width="15" height="1.5" rx=".5" fill="#8b949e" opacity=".45"/>
      <rect x="3" y="18.5" width="12" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="3" y="23" width="7" height="3.5" rx="1.5" fill="#f64f59" opacity=".8"/>
      <rect x="12" y="23" width="7" height="3.5" rx="1.5" fill="none" stroke="rgba(255,255,255,.3)" stroke-width=".8"/>
    `),
    html: `
<div class="blk-hero-banner" style="background-color:#171b22;">
  <div class="blk-container">
    <h6>The Peerless Theme</h6>
    <h1>Build Something <span style="color:var(--primary-color)">Remarkable.</span></h1>
    <p class="blk-hero-sub">A performance-first CMS theme engineered for speed, flexibility, and clean code. No bloat. No guesswork. Just pages that load fast and convert.</p>
    <div class="blk-cta-row">
      <a href="#" class="btn--1">Get Started</a>
      <a href="#" class="btn--2">See Pricing</a>
    </div>
  </div>
</div>`
  },

  /* ───── Navigation ──────────────────────────────────────────────────── */
  {
    id: 'navbar',
    name: 'Mega Menu',
    category: 'Navigation',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#0d0d1f"/>
      <rect x="0" y="0" width="44" height="10" fill="#0a0a18"/>
      <rect x="3" y="3" width="8" height="4" rx="1" fill="#f64f59" opacity=".6"/>
      <rect x="15" y="4" width="4" height="2" rx=".4" fill="#8b949e" opacity=".7"/>
      <rect x="21" y="4" width="5" height="2" rx=".4" fill="#8b949e" opacity=".7"/>
      <rect x="28" y="4" width="4" height="2" rx=".4" fill="#8b949e" opacity=".7"/>
      <rect x="34" y="3" width="7" height="4" rx="1" fill="#f64f59" opacity=".4"/>
      <!-- dropdown panel -->
      <rect x="21" y="10" width="22" height="12" rx="1" fill="#13151c" opacity=".95"/>
      <rect x="23" y="13" width="13" height="1.5" rx=".4" fill="#8b949e" opacity=".5"/>
      <rect x="23" y="16.5" width="11" height="1.5" rx=".4" fill="#8b949e" opacity=".4"/>
      <rect x="23" y="20" width="10" height="1.5" rx=".4" fill="#8b949e" opacity=".35"/>
    `),
    html: `
<header class="peerless-header" style="background-color:#0a0a18;border-bottom:1px solid rgba(255,255,255,.08);position:relative;z-index:100;">
  <div class="sports-page-header" style="background-color:#0a0a18;padding:0 2rem;height:70px;">
    <div class="sports-page-header__container" style="max-width:var(--content-width);margin:0 auto;height:70px;">

      <div class="header__logo">
        <a href="#" style="font-family:var(--heading-font);font-size:1.7rem;color:var(--white);text-decoration:none;letter-spacing:.06em;">PEERLESS</a>
      </div>

      <nav aria-label="Main navigation">
        <ul class="menu__wrapper" style="flex-direction:row;list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:0;">

          <li class="menu__item menu__item--depth-1">
            <a href="#" class="menu__link" style="color:var(--gray);">Home</a>
          </li>

          <li class="menu__item menu__item--depth-1 menu__item--has-submenu" style="position:relative;">
            <a href="#" class="menu__link" style="color:var(--gray);">Services
              <svg style="margin-left:4px;vertical-align:middle;" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <ul class="menu__submenu menu__submenu--level-2" style="display:none;position:absolute;top:100%;left:0;background:#13151c;border:1px solid rgba(255,255,255,.1);border-radius:8px;min-width:200px;padding:.5rem 0;box-shadow:0 8px 24px rgba(0,0,0,.45);list-style:none;margin:0;">
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">Web Design</a></li>
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">Development</a></li>
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">SEO &amp; Growth</a></li>
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">Analytics</a></li>
            </ul>
          </li>

          <li class="menu__item menu__item--depth-1 menu__item--has-submenu" style="position:relative;">
            <a href="#" class="menu__link" style="color:var(--gray);">Solutions
              <svg style="margin-left:4px;vertical-align:middle;" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
            <ul class="menu__submenu menu__submenu--level-2" style="display:none;position:absolute;top:100%;left:0;background:#13151c;border:1px solid rgba(255,255,255,.1);border-radius:8px;min-width:200px;padding:.5rem 0;box-shadow:0 8px 24px rgba(0,0,0,.45);list-style:none;margin:0;">
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">E-Commerce</a></li>
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">SaaS</a></li>
              <li class="menu__item"><a href="#" class="menu__link" style="display:block;padding:.6rem 1.2rem;color:var(--gray);white-space:nowrap;">Enterprise</a></li>
            </ul>
          </li>

          <li class="menu__item menu__item--depth-1">
            <a href="#" class="menu__link" style="color:var(--gray);">Pricing</a>
          </li>

          <li class="menu__item menu__item--depth-1">
            <a href="#" class="menu__link" style="color:var(--gray);">About</a>
          </li>

          <li class="menu__item menu__item--depth-1" style="margin-left:.75rem;">
            <a href="#" class="btn--1" style="display:inline-block;">Contact</a>
          </li>

        </ul>
      </nav>

    </div>
  </div>
</header>`
  },

  /* ───── Content ─────────────────────────────────────────────────────── */
  {
    id: 'section-header',
    name: 'Section Header',
    category: 'Content',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="12" y="7" width="20" height="4" rx=".75" fill="#fff" opacity=".55"/>
      <rect x="8" y="14" width="28" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="12" y="17" width="20" height="1.5" rx=".5" fill="#8b949e" opacity=".35"/>
    `),
    html: `
<div class="blk-section" style="text-align:center;">
  <div class="blk-container">
    <div class="m-header">
      <span class="m-header__label" style="color:var(--primary-color);border:1px solid rgba(246,79,89,.3);border-radius:99px;font-family:var(--main-font);font-size:.8rem;text-transform:uppercase;letter-spacing:.08em;">Our Features</span>
      <h2 style="font-size:clamp(2rem,4vw,3.5rem);color:var(--white);margin-bottom:1rem;">Everything You Need to Succeed</h2>
      <p style="color:var(--gray);max-width:560px;font-size:1.05rem;font-family:var(--main-font);">A comprehensive toolkit built for modern teams who move fast and ship confidently.</p>
    </div>
  </div>
</div>`
  },

  {
    id: 'cards-grid',
    name: 'Cards Grid',
    category: 'Content',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="1" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="15.5" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="30" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="3" y="7" width="9" height="2" rx=".5" fill="#fff" opacity=".5"/>
      <rect x="17.5" y="7" width="9" height="2" rx=".5" fill="#fff" opacity=".5"/>
      <rect x="32" y="7" width="9" height="2" rx=".5" fill="#fff" opacity=".5"/>
      <rect x="3" y="11.5" width="9" height="1" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="3" y="14" width="7" height="1" rx=".5" fill="#8b949e" opacity=".3"/>
      <rect x="17.5" y="11.5" width="9" height="1" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="17.5" y="14" width="7" height="1" rx=".5" fill="#8b949e" opacity=".3"/>
      <rect x="32" y="11.5" width="9" height="1" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="32" y="14" width="7" height="1" rx=".5" fill="#8b949e" opacity=".3"/>
    `),
    html: `
<div class="blk-section">
  <div class="blk-container">
    <div class="m-cards" style="gap:1.25rem;">
      <div class="m-cards__card m-card" style="background:var(--content-background);border-radius:var(--border-radius);padding:1.75rem;">
        <div class="m-card__content">
          <div style="font-size:2rem;margin-bottom:1rem;">⚡</div>
          <h3 style="color:var(--white);margin-bottom:.5rem;font-family:var(--heading-font);">Lightning Fast</h3>
          <div class="m-card__text">
            <p style="color:var(--gray);font-family:var(--main-font);">Zero unnecessary dependencies. Optimised for Core Web Vitals from day one.</p>
          </div>
        </div>
      </div>
      <div class="m-cards__card m-card" style="background:var(--content-background);border-radius:var(--border-radius);padding:1.75rem;">
        <div class="m-card__content">
          <div style="font-size:2rem;margin-bottom:1rem;">🎨</div>
          <h3 style="color:var(--white);margin-bottom:.5rem;font-family:var(--heading-font);">Fully Themeable</h3>
          <div class="m-card__text">
            <p style="color:var(--gray);font-family:var(--main-font);">CSS custom properties power every colour token — change one variable, restyle everything.</p>
          </div>
        </div>
      </div>
      <div class="m-cards__card m-card" style="background:var(--content-background);border-radius:var(--border-radius);padding:1.75rem;">
        <div class="m-card__content">
          <div style="font-size:2rem;margin-bottom:1rem;">🔒</div>
          <h3 style="color:var(--white);margin-bottom:.5rem;font-family:var(--heading-font);">Secure & Reliable</h3>
          <div class="m-card__text">
            <p style="color:var(--gray);font-family:var(--main-font);">Enterprise-grade security baked in. Sleep easy knowing your site is safe.</p>
          </div>
        </div>
      </div>
      <div class="m-cards__card m-card" style="background:var(--content-background);border-radius:var(--border-radius);padding:1.75rem;">
        <div class="m-card__content">
          <div style="font-size:2rem;margin-bottom:1rem;">📱</div>
          <h3 style="color:var(--white);margin-bottom:.5rem;font-family:var(--heading-font);">Mobile First</h3>
          <div class="m-card__text">
            <p style="color:var(--gray);font-family:var(--main-font);">Responsive layouts that look great on every device, every screen size.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  {
    id: 'two-col-media',
    name: 'Two Column Media',
    category: 'Content',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="2" y="5" width="16" height="20" rx="2" fill="#0d0d1f"/>
      <rect x="22" y="6" width="13" height="2.5" rx=".5" fill="#fff" opacity=".55"/>
      <rect x="22" y="11" width="19" height="1.2" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="22" y="14" width="17" height="1.2" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="22" y="17" width="19" height="1.2" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="22" y="22" width="9" height="3.5" rx="1.5" fill="#f64f59" opacity=".75"/>
    `),
    html: `
<div class="blk-section">
  <div class="blk-container">
    <div class="m-two-column-media-block m-two-column-media-block--row" style="gap:3rem;padding:2rem;background:var(--content-background);border-radius:var(--border-radius);">
      <div class="m-two-column-media-block__media" style="flex:1;min-width:280px;">
        <div class="blk-img-ph" style="height:320px;">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span>Your image here</span>
        </div>
      </div>
      <div class="m-two-column-media-block__text" style="flex:1;flex-direction:column;align-items:flex-start;">
        <div class="m-two-column-media-block__text__container" style="padding:1rem 0;">
          <h2 style="color:var(--white);margin-bottom:1rem;font-size:clamp(1.5rem,3vw,2.5rem);">Why We Built Peerless</h2>
          <p style="color:var(--gray);margin-bottom:1rem;font-family:var(--main-font);">We were tired of bloated themes that slowed down every page and made simple edits feel like surgery. Peerless is the theme we always wanted — lean, opinionated, and built for the long run.</p>
          <p style="color:var(--gray);margin-bottom:2rem;font-family:var(--main-font);">Every decision was made with performance and flexibility in mind. No unnecessary modules. No hidden weight.</p>
          <a href="#" class="btn--1" style="max-width:200px;">Learn More</a>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  {
    id: 'images-animated',
    name: 'Images Animated',
    category: 'Content',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="2" y="5" width="14" height="2.5" rx=".5" fill="#fff" opacity=".55"/>
      <rect x="2" y="10" width="16" height="1.2" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="2" y="13" width="13" height="1.2" rx=".5" fill="#8b949e" opacity=".35"/>
      <rect x="2" y="23" width="8" height="3.5" rx="1.5" fill="#f64f59" opacity=".8"/>
      <rect x="20" y="3" width="14" height="6" rx="1.5" fill="#0d0d1f" transform="translate(-1.5,0)"/>
      <rect x="23" y="11" width="14" height="6" rx="1.5" fill="#1e2028"/>
      <rect x="20" y="20" width="14" height="6" rx="1.5" fill="#0d0d1f" transform="translate(1.5,0)"/>
      <rect x="37" y="6" width="5" height="17" rx="1.5" fill="#f64f59" opacity=".25"/>
    `),
    html: `
<div class="blk-section" style="overflow:hidden;">
  <div class="blk-container">
    <div class="m-image-animated">
      <div class="m-image-animated__container">
        <div class="m-image-animated__left">
          <div class="m-image-animated__left-content">
            <h2 style="color:var(--white);font-size:clamp(1.75rem,3vw,3rem);margin-bottom:1rem;">Built Different.</h2>
            <p style="color:var(--gray);margin-bottom:1.5rem;font-family:var(--main-font);">The story behind Peerless — and why we built it differently from every other HubSpot theme.</p>
            <div class="m-image-animated__button-wrapper">
              <a class="btn--1" href="#">Discover Our Story</a>
            </div>
          </div>
        </div>
        <div class="m-image-animated__right">
          <div class="m-image-animated__img m-image-animated__img--1 blk-img-ph" style="height:160px;border-radius:var(--border-radius);">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <div class="m-image-animated__img m-image-animated__img--2 blk-img-ph" style="height:160px;border-radius:var(--border-radius);">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <div class="m-image-animated__img m-image-animated__img--3 blk-img-ph" style="height:160px;border-radius:var(--border-radius);">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <div class="m-image-animated__block"></div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  /* ───── Social Proof ────────────────────────────────────────────────── */
  {
    id: 'testimonials',
    name: 'Testimonials',
    category: 'Social Proof',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="2" y="2" width="40" height="26" rx="2" fill="#0d0d1f"/>
      <rect x="15" y="7" width="14" height="2" rx=".5" fill="#f64f59" opacity=".5"/>
      <rect x="8" y="12" width="28" height="2" rx=".5" fill="#fff" opacity=".45"/>
      <rect x="11" y="16" width="22" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="17" y="21" width="10" height="1.5" rx=".5" fill="#8b949e" opacity=".3"/>
      <circle cx="4.5" cy="15" r="2" fill="#0d0d1f" stroke="#f64f59" stroke-width=".7"/>
      <circle cx="39.5" cy="15" r="2" fill="#0d0d1f" stroke="#f64f59" stroke-width=".7"/>
    `),
    html: `
<div class="blk-section" style="background:var(--content-background);">
  <div class="blk-container">
    <div class="m-testimonial__container" style="padding:3rem 1rem;">
      <div class="m-testimonial" style="background:var(--background-color);padding:min-height:300px;">
        <div class="m-testimonial__track" id="mTestimonialTrack">
          <div class="m-testimonial__item">
            <div class="m-testimonial__content">
              <p>"Peerless completely transformed how we build HubSpot pages. The speed alone was worth the switch."</p>
              <p class="m-testimonial__author">— Jordan Kim, Head of Marketing at NovaCo</p>
            </div>
          </div>
          <div class="m-testimonial__item">
            <div class="m-testimonial__content">
              <p>"We cut page load times by 40% after migrating to Peerless. Our clients noticed immediately."</p>
              <p class="m-testimonial__author">— Alex Rivera, Web Developer</p>
            </div>
          </div>
          <div class="m-testimonial__item">
            <div class="m-testimonial__content">
              <p>"The cleanest HubSpot theme I've ever worked with. No bloat, no surprises — just solid code."</p>
              <p class="m-testimonial__author">— Sam Osei, CMS Architect</p>
            </div>
          </div>
        </div>
        <div class="m-testimonial__buttons">
          <button class="m-testimonial__button" id="prev" aria-label="Previous"></button>
          <button class="m-testimonial__button" id="next" aria-label="Next"></button>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  /* ───── Pricing ──────────────────────────────────────────────────────── */
  {
    id: 'pricing',
    name: 'Pricing Cards',
    category: 'Pricing',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="1" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="15.5" y="2" width="13" height="26" rx="2" fill="#1e2028"/>
      <rect x="30" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="4" y="8" width="7" height="3" rx=".5" fill="#fff" opacity=".4"/>
      <rect x="18" y="6" width="7" height="3" rx=".5" fill="#f64f59" opacity=".7"/>
      <rect x="33" y="8" width="7" height="3" rx=".5" fill="#fff" opacity=".4"/>
      <rect x="3" y="22" width="10" height="2.5" rx="1" fill="#0d0d1f" stroke="rgba(255,255,255,.2)" stroke-width=".5"/>
      <rect x="17" y="22" width="11" height="2.5" rx="1" fill="#f64f59" opacity=".75"/>
      <rect x="31" y="22" width="10" height="2.5" rx="1" fill="#0d0d1f" stroke="rgba(255,255,255,.2)" stroke-width=".5"/>
    `),
    html: `
<div class="blk-section">
  <div class="blk-container">
    <div style="text-align:center;margin-bottom:3rem;">
      <h2 style="color:var(--white);font-size:clamp(1.75rem,3vw,3rem);">Choose Your Plan</h2>
      <p style="color:var(--gray);font-family:var(--main-font);">Flexible pricing to fit every team and project.</p>
    </div>
    <div class="m-pricing">
      <div class="m-pricing__card" style="background:var(--content-background);">
        <div class="m-pricing__card__content">
          <div class="m-pricing__card__desc" style="margin-top:28px;">
            <h3 class="m-pricing__card__desc__header">Starter</h3>
            <p>Perfect for small teams and side projects getting off the ground.</p>
          </div>
          <div class="m-pricing__card__price">
            <div class="m-pricing__card__price__wrapper">
              <div class="m-pricing__card__price__currency">$</div>
              <div class="m-pricing__card__price__amount">29</div>
              <div class="m-pricing__card__price__cc">USD</div>
            </div>
            <div class="m-pricing__card__price__desc"><span>per month, billed annually</span></div>
          </div>
          <div class="m-pricing__card__cta">
            <div class="m-pricing__card__cta__buttons">
              <a href="#" class="btn--2">Get Started</a>
            </div>
          </div>
        </div>
      </div>
      <div class="m-pricing__card t-1-gold-border">
        <div class="m-pricing__card__promo">
          <span class="m-pricing__card__promo__text">Most Popular</span>
        </div>
        <div class="m-pricing__card__content">
          <div class="m-pricing__card__desc">
            <h3 class="m-pricing__card__desc__header">Pro</h3>
            <p>For growing businesses that need more power and customisation.</p>
          </div>
          <div class="m-pricing__card__price">
            <div class="m-pricing__card__price__wrapper">
              <div class="m-pricing__card__price__currency">$</div>
              <div class="m-pricing__card__price__amount">79</div>
              <div class="m-pricing__card__price__cc">USD</div>
            </div>
            <div class="m-pricing__card__price__desc"><span>per month, billed annually</span></div>
          </div>
          <div class="m-pricing__card__cta">
            <div class="m-pricing__card__cta__buttons">
              <a href="#" class="btn--1">Get Started</a>
            </div>
          </div>
        </div>
      </div>
      <div class="m-pricing__card" style="background:var(--content-background);">
        <div class="m-pricing__card__content">
          <div class="m-pricing__card__desc" style="margin-top:28px;">
            <h3 class="m-pricing__card__desc__header">Enterprise</h3>
            <p>Unlimited everything for large organisations with custom needs.</p>
          </div>
          <div class="m-pricing__card__price">
            <div class="m-pricing__card__price__wrapper">
              <div class="m-pricing__card__price__currency">$</div>
              <div class="m-pricing__card__price__amount">199</div>
              <div class="m-pricing__card__price__cc">USD</div>
            </div>
            <div class="m-pricing__card__price__desc"><span>per month, billed annually</span></div>
          </div>
          <div class="m-pricing__card__cta">
            <div class="m-pricing__card__cta__buttons">
              <a href="#" class="btn--2">Contact Sales</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  /* ───── FAQ ──────────────────────────────────────────────────────────── */
  {
    id: 'faq',
    name: 'FAQ Accordion',
    category: 'Content',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="2" y="3" width="40" height="4.5" rx="1.5" fill="#0d0d1f"/>
      <rect x="2" y="9" width="40" height="4.5" rx="1.5" fill="#0d0d1f"/>
      <rect x="2" y="15" width="40" height="4.5" rx="1.5" fill="#1e2028"/>
      <rect x="2" y="21" width="40" height="4.5" rx="1.5" fill="#0d0d1f"/>
      <rect x="5" y="4.5" width="22" height="1.5" rx=".5" fill="#fff" opacity=".45"/>
      <rect x="5" y="10.5" width="20" height="1.5" rx=".5" fill="#fff" opacity=".45"/>
      <rect x="5" y="16.5" width="24" height="1.5" rx=".5" fill="#fff" opacity=".55"/>
      <rect x="5" y="22.5" width="18" height="1.5" rx=".5" fill="#fff" opacity=".45"/>
      <text x="39" y="6.5" font-size="5" fill="#8b949e" font-family="sans-serif">+</text>
      <text x="39" y="12.5" font-size="5" fill="#8b949e" font-family="sans-serif">+</text>
      <text x="39" y="18.5" font-size="5" fill="#f64f59" font-family="sans-serif">−</text>
      <text x="39" y="24.5" font-size="5" fill="#8b949e" font-family="sans-serif">+</text>
    `),
    html: `
<div class="blk-section">
  <div class="blk-container">
    <div style="text-align:center;margin-bottom:2rem;">
      <h2 style="color:var(--white);font-size:clamp(1.75rem,3vw,3rem);">Frequently Asked Questions</h2>
    </div>
    <div class="m-faq-accordion">
      <div class="m-faq-accordion__wrapper">
        <h4 class="m-faq-accordion__accordion__panel">What is Peerless and who is it for?</h4>
        <div class="m-faq-accordion__panel__content">
          <div class="m-faq-accodion__panel__content__text">
            <p style="font-family:var(--main-font);">Peerless is a performance-first HubSpot CMS theme designed for marketers, developers, and agencies who want fast, flexible, and maintainable pages without sacrificing design quality.</p>
          </div>
        </div>
        <h4 class="m-faq-accordion__accordion__panel">How do I customise the theme colours?</h4>
        <div class="m-faq-accordion__panel__content">
          <div class="m-faq-accodion__panel__content__text">
            <p style="font-family:var(--main-font);">All colours are controlled via CSS custom properties (variables). Update the values in the theme settings or directly in the CSS to restyle the entire site instantly.</p>
          </div>
        </div>
        <h4 class="m-faq-accordion__accordion__panel">Does Peerless work with HubSpot CMS Free?</h4>
        <div class="m-faq-accordion__panel__content">
          <div class="m-faq-accodion__panel__content__text">
            <p style="font-family:var(--main-font);">Yes! The core theme is compatible with all HubSpot CMS tiers. Some advanced module features require CMS Professional or higher.</p>
          </div>
        </div>
        <h4 class="m-faq-accordion__accordion__panel">Can I use Peerless for client projects?</h4>
        <div class="m-faq-accordion__panel__content">
          <div class="m-faq-accodion__panel__content__text">
            <p style="font-family:var(--main-font);">Absolutely. The Pro and Enterprise plans include an agency licence that allows you to build unlimited client sites.</p>
          </div>
        </div>
        <h4 class="m-faq-accordion__accordion__panel">Is there ongoing support and updates?</h4>
        <div class="m-faq-accordion__panel__content">
          <div class="m-faq-accodion__panel__content__text">
            <p style="font-family:var(--main-font);">All paid plans include priority support and free theme updates. We ship improvements regularly based on customer feedback.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  /* ───── Gallery ──────────────────────────────────────────────────────── */
  {
    id: 'gallery',
    name: 'Image Gallery',
    category: 'Media',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="1" y="4" width="13" height="22" rx="2" fill="#0d0d1f"/>
      <rect x="15.5" y="4" width="13" height="10" rx="2" fill="#0d0d1f"/>
      <rect x="15.5" y="16" width="13" height="10" rx="2" fill="#1e2028"/>
      <rect x="30" y="4" width="13" height="10" rx="2" fill="#1e2028"/>
      <rect x="30" y="16" width="13" height="10" rx="2" fill="#0d0d1f"/>
    `),
    html: `
<div class="blk-section" style="background:var(--content-background);padding-inline:0;">
  <div style="max-width:var(--content-width);margin:0 auto;padding:3rem 1.5rem;">
    <div class="m-image-gallery">
      <div class="m-image-gallery__container">
        <div class="m-image-gallery__item">
          <div class="blk-img-ph m-image-gallery__image-fv" style="aspect-ratio:4/3;">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
        </div>
        <div class="m-image-gallery__item">
          <div class="blk-img-ph m-image-gallery__image-fv" style="aspect-ratio:4/3;">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
        </div>
        <div class="m-image-gallery__item">
          <div class="blk-img-ph m-image-gallery__image-fv" style="aspect-ratio:4/3;">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:.3"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`
  },

  /* ───── Forms ────────────────────────────────────────────────────────── */
  {
    id: 'contact-form',
    name: 'Contact Form',
    category: 'Forms',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="6" y="5" width="32" height="3" rx="1.5" fill="#0d0d1f"/>
      <rect x="6" y="10" width="32" height="3" rx="1.5" fill="#0d0d1f"/>
      <rect x="6" y="15" width="32" height="8" rx="1.5" fill="#0d0d1f"/>
      <rect x="13" y="25" width="18" height="3" rx="1.5" fill="#f64f59" opacity=".7"/>
    `),
    html: `
<div class="blk-section">
  <div class="blk-container">
    <div style="text-align:center;margin-bottom:2.5rem;">
      <h2 style="color:var(--white);font-size:clamp(1.75rem,3vw,3rem);">Get In Touch</h2>
      <p style="color:var(--gray);font-family:var(--main-font);">Have questions? We'd love to hear from you.</p>
    </div>
    <form class="blk-contact-form" onsubmit="return false;">
      <div class="blk-form-group">
        <label>Name</label>
        <input type="text" placeholder="Jane Smith" />
      </div>
      <div class="blk-form-group">
        <label>Email</label>
        <input type="email" placeholder="jane@example.com" />
      </div>
      <div class="blk-form-group">
        <label>Message</label>
        <textarea rows="5" placeholder="Your message…"></textarea>
      </div>
      <div style="text-align:center;">
        <button type="submit" class="btn--1" style="max-width:220px;">Send Message</button>
      </div>
    </form>
  </div>
</div>`
  },

  /* ───── Footer ───────────────────────────────────────────────────────── */
  {
    id: 'footer',
    name: 'Footer',
    category: 'Footer',
    thumb: makeSVG(`
      <rect width="44" height="30" fill="#171b22"/>
      <rect x="0" y="18" width="44" height="12" fill="#0d0d1f"/>
      <rect x="3" y="21" width="16" height="1.5" rx=".5" fill="#8b949e" opacity=".5"/>
      <rect x="22" y="21" width="6" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="30" y="21" width="6" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <rect x="38" y="21" width="4" height="1.5" rx=".5" fill="#8b949e" opacity=".4"/>
      <circle cx="6" cy="26" r="1.5" fill="#8b949e" opacity=".3"/>
      <circle cx="11" cy="26" r="1.5" fill="#8b949e" opacity=".3"/>
      <circle cx="16" cy="26" r="1.5" fill="#8b949e" opacity=".3"/>
      <circle cx="21" cy="26" r="1.5" fill="#8b949e" opacity=".3"/>
    `),
    html: `
<footer style="background:var(--content-background);padding:2.5rem 1.5rem;">
  <div class="m-1-footer" style="max-width:var(--content-width);margin:0 auto;background:transparent;">
    <div class="m-1-footer__content">
      <p>&copy; <span id="m-1-footer__currentYear"></span> Peerless Solutions. All rights reserved.</p>
      <a href="mailto:info@peerless.com" class="m-1-footer__email-link" style="color:var(--gray);font-family:var(--main-font);">
        info@peerless.com
      </a>
      <nav style="display:flex;gap:1.5rem;">
        <a href="#" style="color:var(--gray);font-size:.875rem;font-family:var(--main-font);">Privacy</a>
        <a href="#" style="color:var(--gray);font-size:.875rem;font-family:var(--main-font);">Terms</a>
        <a href="#" style="color:var(--gray);font-size:.875rem;font-family:var(--main-font);">GitHub</a>
      </nav>
    </div>
  </div>
</footer>`
  }
];

/* ── Home Template (default pre-loaded blocks) ─────────────────────────── */
const HOME_TEMPLATE = [
  'navbar',
  'hero-banner',
  'section-header',
  'cards-grid',
  'two-col-media',
  'images-animated',
  'testimonials',
  'pricing',
  'faq',
  'gallery',
  'contact-form',
  'footer',
];

/* ── DOM refs ───────────────────────────────────────────────────────────── */
const canvasEl      = document.getElementById('canvas-blocks');
const paletteEl     = document.getElementById('block-palette');
const emptyEl       = document.getElementById('canvas-empty');
const blockCountEl  = document.getElementById('block-count');
const searchEl      = document.getElementById('block-search');
const pageTitleEl   = document.getElementById('page-title');
const toastEl       = document.getElementById('pf-toast');

/* ── State ──────────────────────────────────────────────────────────────── */
let instances  = [];   // [{uid, blockId, name}]
let history    = [];   // undo stack (array of snapshots)

/* ── Helpers ────────────────────────────────────────────────────────────── */
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function uid() {
  return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function saveHistory() {
  history.push(instances.map(i => ({ ...i })));
  if (history.length > 40) history.shift();
}

function updateBlockCount() {
  const n = instances.length;
  blockCountEl.textContent = `${n} block${n !== 1 ? 's' : ''}`;
}

function updateEmptyState() {
  const hasBlocks = instances.length > 0;
  emptyEl.classList.toggle('pf-empty--hidden', hasBlocks);
}

function getBlock(id) {
  return BLOCKS.find(b => b.id === id);
}

/* ── Inline editing ─────────────────────────────────────────────────────── */
function makeEditable(contentEl) {
  contentEl.querySelectorAll('*').forEach(el => {
    const tag = el.tagName;
    if (['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'BUTTON', 'SELECT', 'FORM'].includes(tag)) return;
    if (el.closest('svg')) return;
    // Only make leaf text nodes editable
    const hasElChildren = Array.from(el.childNodes).some(n => n.nodeType === 1);
    if (!hasElChildren && el.textContent.trim().length > 0) {
      el.contentEditable = 'true';
      el.spellcheck = false;
    }
  });
}

/* ── Block element factory ──────────────────────────────────────────────── */
function createBlockEl(blockDef, id) {
  const wrap = document.createElement('div');
  wrap.className = 'pf-cblock';
  wrap.dataset.uid = id;

  wrap.innerHTML = `
    <div class="pf-cblock__toolbar">
      <span class="pf-cblock__name">${blockDef.name}</span>
      <button class="pf-tool-btn" data-action="up"  title="Move up">↑</button>
      <button class="pf-tool-btn" data-action="dn"  title="Move down">↓</button>
      <button class="pf-tool-btn" data-action="dup" title="Duplicate">⧉</button>
      <button class="pf-tool-btn pf-tool-btn--del" data-action="del" title="Delete">✕</button>
    </div>
    <div class="pf-cblock__content">${blockDef.html}</div>
  `;

  // Make text editable
  makeEditable(wrap.querySelector('.pf-cblock__content'));

  // Image placeholder upload
  initImageUploads(wrap);

  // Wire up toolbar buttons
  wrap.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const action = btn.dataset.action;
      if (action === 'del') removeBlock(id);
      else if (action === 'dup') duplicateBlock(id);
      else if (action === 'up')  moveBlock(id, -1);
      else if (action === 'dn')  moveBlock(id,  1);
    });
  });

  // Activate testimonial carousel if present
  const track = wrap.querySelector('#mTestimonialTrack');
  if (track) initTestimonialCarousel(wrap);

  // Run FAQ accordion JS if present
  const faqPanels = wrap.querySelectorAll('.m-faq-accordion__accordion__panel');
  if (faqPanels.length) initAccordion(wrap);

  // Footer year
  const yearEl = wrap.querySelector('#m-1-footer__currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mega menu dropdowns (hover on desktop, click on mobile)
  wrap.querySelectorAll('.menu__item--has-submenu').forEach(item => {
    const submenu = item.querySelector('.menu__submenu');
    if (!submenu) return;
    item.addEventListener('mouseenter', () => { submenu.style.display = 'block'; });
    item.addEventListener('mouseleave', () => { submenu.style.display = 'none'; });
  });

  return wrap;
}

/* ── Add block ──────────────────────────────────────────────────────────── */
function addBlock(blockId) {
  const def = getBlock(blockId);
  if (!def) return;
  saveHistory();
  const id = uid();
  instances.push({ uid: id, blockId, name: def.name });
  const el = createBlockEl(def, id);
  canvasEl.appendChild(el);
  initBlockAnimations(el);
  updateEmptyState();
  updateBlockCount();
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  playBlockSound();
}

/* ── Remove block ───────────────────────────────────────────────────────── */
function removeBlock(id) {
  saveHistory();
  instances = instances.filter(i => i.uid !== id);
  canvasEl.querySelector(`[data-uid="${id}"]`)?.remove();
  updateEmptyState();
  updateBlockCount();
}

/* ── Duplicate block ────────────────────────────────────────────────────── */
function duplicateBlock(id) {
  const idx = instances.findIndex(i => i.uid === id);
  if (idx === -1) return;
  saveHistory();
  const src = instances[idx];
  const def = getBlock(src.blockId);
  if (!def) return;
  const newId = uid();
  instances.splice(idx + 1, 0, { uid: newId, blockId: src.blockId, name: def.name });
  const srcEl = canvasEl.querySelector(`[data-uid="${id}"]`);
  const newEl = createBlockEl(def, newId);
  srcEl?.after(newEl);
  initBlockAnimations(newEl);
  updateBlockCount();
  playBlockSound();
  showToast('Block duplicated');
}

/* ── Move block ─────────────────────────────────────────────────────────── */
function moveBlock(id, dir) {
  const idx = instances.findIndex(i => i.uid === id);
  if (idx === -1) return;
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= instances.length) return;
  saveHistory();
  [instances[idx], instances[newIdx]] = [instances[newIdx], instances[idx]];
  renderCanvas();
}

/* ── Re-render canvas from state ────────────────────────────────────────── */
function renderCanvas() {
  canvasEl.innerHTML = '';
  instances.forEach(inst => {
    const def = getBlock(inst.blockId);
    if (!def) return;
    const el = createBlockEl(def, inst.uid);
    canvasEl.appendChild(el);
    initBlockAnimations(el);
  });
  updateEmptyState();
  updateBlockCount();
}

/* ── Clear canvas ───────────────────────────────────────────────────────── */
function clearCanvas() {
  if (instances.length === 0) return;
  if (!confirm('Clear all blocks? This cannot be undone.')) return;
  history = [];
  instances = [];
  canvasEl.innerHTML = '';
  updateEmptyState();
  updateBlockCount();
}

/* ── Undo ───────────────────────────────────────────────────────────────── */
function undo() {
  if (!history.length) { showToast('Nothing to undo'); return; }
  instances = history.pop();
  renderCanvas();
  showToast('Undo');
}

/* ── Build palette ──────────────────────────────────────────────────────── */
function renderPalette(filter = '') {
  const q = filter.trim().toLowerCase();
  const cats = {};
  BLOCKS.forEach(b => {
    if (q && !b.name.toLowerCase().includes(q) && !b.category.toLowerCase().includes(q)) return;
    if (!cats[b.category]) cats[b.category] = [];
    cats[b.category].push(b);
  });

  paletteEl.innerHTML = '';
  const keys = Object.keys(cats);

  if (!keys.length) {
    paletteEl.innerHTML = '<p class="pf-no-results">No blocks found</p>';
    return;
  }

  keys.forEach(cat => {
    const group = document.createElement('div');
    group.className = 'pf-block-group';
    group.innerHTML = `<div class="pf-block-group__label">${cat}</div>
                       <div class="pf-block-list" id="bl-${cat}"></div>`;
    const list = group.querySelector('.pf-block-list');
    cats[cat].forEach(b => {
      const item = document.createElement('div');
      item.className = 'pf-palette-item';
      item.setAttribute('role', 'listitem');
      item.setAttribute('title', `Add ${b.name}`);
      item.innerHTML = `
        <div class="pf-palette-item__thumb">${b.thumb}</div>
        <span class="pf-palette-item__name">${b.name}</span>
      `;
      item.addEventListener('click', () => addBlock(b.id));
      list.appendChild(item);
    });
    paletteEl.appendChild(group);
  });
}

/* ── Export HTML ────────────────────────────────────────────────────────── */
function getPageHTML() {
  const title = pageTitleEl.value.trim() || 'Untitled Page';
  let bodyHTML = '';
  canvasEl.querySelectorAll('.pf-cblock').forEach(wrap => {
    const content = wrap.querySelector('.pf-cblock__content');
    if (content) bodyHTML += content.innerHTML.trim() + '\n';
  });

  /* Resolve the directory where builder.html lives so preview links work */
  const baseHref = location.href.replace(/[^/]*$/, '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <!-- base lets the blank preview tab resolve relative CSS/image paths -->
  <base href="${baseHref}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    /* Base reset for exported page */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: var(--main-font); background-color: var(--background-color); color: var(--white); line-height: 1.4; overflow-wrap: break-word; }
    img { max-width: 100%; height: auto; vertical-align: middle; }
    a { cursor: pointer; color: var(--white); text-decoration: none; }
    a:hover { opacity: 0.8; }
    p { font-size: 1rem; margin: 0 0 .4rem; }
    h1, h2, h3, h4, h5, h6 { margin: 0 0 1.4rem; font-family: var(--heading-font); }
    ul, ol { margin: 0 0 1.4rem; padding: 0; list-style: none; }
    button, .button { cursor: pointer; display: inline-flex; min-height: var(--button-height); justify-content: center; align-items: center; transition: all .15s linear; }
  </style>
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/peerless.css" />
</head>
<body>
${bodyHTML}
<script>
  // Footer year
  document.querySelectorAll('#m-1-footer__currentYear').forEach(el => el.textContent = new Date().getFullYear());

  // FAQ Accordion
  document.querySelectorAll('.m-faq-accordion__accordion__panel').forEach(panel => {
    panel.addEventListener('click', function() {
      const isOpen = this.classList.contains('m-faq-accordion-active');
      document.querySelectorAll('.m-faq-accordion__accordion__panel').forEach(p => {
        p.classList.remove('m-faq-accordion-active');
        const c = p.nextElementSibling;
        if (c) c.style.maxHeight = null;
      });
      if (!isOpen) {
        this.classList.add('m-faq-accordion-active');
        const content = this.nextElementSibling;
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Testimonial carousel
  document.querySelectorAll('.m-testimonial').forEach(player => {
    const track = player.querySelector('.m-testimonial__track');
    const items = player.querySelectorAll('.m-testimonial__item');
    if (!track || !items.length) return;
    let cur = 0;
    const show = i => {
      cur = (i + items.length) % items.length;
      track.style.transform = 'translateX(-' + (cur * 100) + '%)';
    };
    player.querySelector('#prev')?.addEventListener('click', () => show(cur - 1));
    player.querySelector('#next')?.addEventListener('click', () => show(cur + 1));
  });

  // Images animated IntersectionObserver
  document.querySelectorAll('.m-image-animated').forEach(el => {
    const img1 = el.querySelector('.m-image-animated__img--1');
    const img2 = el.querySelector('.m-image-animated__img--2');
    const img3 = el.querySelector('.m-image-animated__img--3');
    const block = el.querySelector('.m-image-animated__block');
    if (!img1) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        [img1, img2, img3, block].forEach(x => x && x.classList.toggle('is-observed', e.isIntersecting));
      });
    }, { threshold: 0.2 });
    io.observe(el);
  });
<\/script>
</body>
</html>`;
}

function getFontFallback() {
  return `/* Inline font fallback if Google Fonts unavailable */
    :root { --main-font: 'Montserrat', system-ui, sans-serif; --heading-font: 'Bebas Neue', 'Oswald', Arial, sans-serif; }`;
}

function exportHTML() {
  if (!instances.length) { showToast('Add some blocks first!'); return; }
  const html = getPageHTML();
  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = (pageTitleEl.value.trim() || 'page').replace(/\s+/g, '-').toLowerCase() + '.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('HTML exported!');
}

function previewPage() {
  if (!instances.length) { showToast('Add some blocks first!'); return; }
  const html = getPageHTML();
  const win  = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
}

/* ── Interactive blocks in canvas ──────────────────────────────────────── */
function initTestimonialCarousel(wrap) {
  const track = wrap.querySelector('#mTestimonialTrack');
  const items = wrap.querySelectorAll('.m-testimonial__item');
  if (!track || !items.length) return;
  let cur = 0;
  const show = i => {
    cur = (i + items.length) % items.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
  };
  wrap.querySelector('#prev')?.addEventListener('click', e => { e.stopPropagation(); show(cur - 1); });
  wrap.querySelector('#next')?.addEventListener('click', e => { e.stopPropagation(); show(cur + 1); });
}

function initAccordion(wrap) {
  wrap.querySelectorAll('.m-faq-accordion__accordion__panel').forEach(panel => {
    panel.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = this.classList.contains('m-faq-accordion-active');
      wrap.querySelectorAll('.m-faq-accordion__accordion__panel').forEach(p => {
        p.classList.remove('m-faq-accordion-active');
        const c = p.nextElementSibling;
        if (c) c.style.maxHeight = null;
      });
      if (!isOpen) {
        this.classList.add('m-faq-accordion-active');
        const content = this.nextElementSibling;
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

function initImagesAnimated(el, scrollRoot) {
  const img1  = el.querySelector('.m-image-animated__img--1');
  const img2  = el.querySelector('.m-image-animated__img--2');
  const img3  = el.querySelector('.m-image-animated__img--3');
  const block = el.querySelector('.m-image-animated__block');
  if (!img1) return;
  const targets = [img1, img2, img3, block].filter(Boolean);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => targets.forEach(t => t.classList.toggle('is-observed', e.isIntersecting)));
  }, { root: scrollRoot || null, threshold: 0.15 });
  io.observe(el);
}

/* ── Image upload on placeholder click ──────────────────────────────────── */
function initImageUploads(wrap) {
  wrap.querySelectorAll('.blk-img-ph').forEach(ph => {
    ph.addEventListener('click', e => {
      // Don't open picker if clicking an already-uploaded image
      if (ph.classList.contains('has-image')) return;
      e.stopPropagation();
      const input = document.createElement('input');
      input.type   = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';
      document.body.appendChild(input);
      input.click();
      input.addEventListener('change', () => {
        const file = input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          // Clear placeholder content and drop in the uploaded image
          ph.innerHTML = `<img src="${ev.target.result}" alt="${file.name}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--border-radius);display:block;" />`;
          ph.classList.add('has-image');
        };
        reader.readAsDataURL(file);
        document.body.removeChild(input);
      });
    });
  });
}

/* Called after a block element is inserted into the DOM */
function initBlockAnimations(el) {
  const canvasScroll = document.getElementById('canvas-wrap');
  const animEl = el.querySelector('.m-image-animated');
  if (animEl) initImagesAnimated(animEl, canvasScroll);
}

/* ── Keyboard shortcuts ─────────────────────────────────────────────────── */
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
});

/* ── Init ───────────────────────────────────────────────────────────────── */
(function init() {
  renderPalette();

  searchEl.addEventListener('input', () => renderPalette(searchEl.value));

  document.getElementById('btn-export').addEventListener('click', exportHTML);
  document.getElementById('btn-preview').addEventListener('click', previewPage);
  document.getElementById('btn-clear').addEventListener('click', clearCanvas);
  document.getElementById('btn-undo').addEventListener('click', undo);

  // Pre-load home template
  HOME_TEMPLATE.forEach(blockId => {
    const def = getBlock(blockId);
    if (!def) return;
    const id = uid();
    instances.push({ uid: id, blockId, name: def.name });
    const el = createBlockEl(def, id);
    canvasEl.appendChild(el);
  });
  updateEmptyState();
  updateBlockCount();
})();
