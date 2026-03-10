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

// ── Audio Player ─────────────────────────────────────────────
//
// TRACKS — edit this array to add your own audio files.
// Supported formats: mp3, ogg, wav, flac
//
const TRACKS = [
  { title: 'Track One',   artist: 'Artist Name',    src: 'assets/audio/track-1.mp3', cover: 'assets/images/audio-cover.svg' },
  { title: 'Track Two',   artist: 'Another Artist', src: 'assets/audio/track-2.mp3', cover: 'assets/images/audio-cover.svg' },
  { title: 'Track Three', artist: 'Band Name',       src: 'assets/audio/track-3.mp3', cover: 'assets/images/audio-cover.svg' },
];

const apAudioEl = document.getElementById('ap-audio');

if (apAudioEl) {
  // DOM refs
  const apPlayer    = document.getElementById('audio-player');
  const apCover     = document.getElementById('ap-cover');
  const apTitle     = document.getElementById('ap-title');
  const apArtist    = document.getElementById('ap-artist');
  const apPlayBtn   = document.getElementById('ap-play');
  const apPlayIcon  = document.getElementById('ap-play-icon');
  const apPauseIcon = document.getElementById('ap-pause-icon');
  const apPrevBtn   = document.getElementById('ap-prev');
  const apNextBtn   = document.getElementById('ap-next');
  const apShuffle   = document.getElementById('ap-shuffle');
  const apRepeat    = document.getElementById('ap-repeat');
  const apSeekBar   = document.getElementById('ap-seek-bar');
  const apCurrent   = document.getElementById('ap-current');
  const apDuration  = document.getElementById('ap-duration');
  const apVolBar    = document.getElementById('ap-volume-bar');
  const apMuteBtn   = document.getElementById('ap-mute');
  const apVolIcon   = document.getElementById('ap-vol-icon');
  const apMutedIcon = document.getElementById('ap-muted-icon');
  const apPlaylist  = document.getElementById('ap-playlist');
  const apCanvas    = document.getElementById('ap-canvas');
  const apCtx2d     = apCanvas ? apCanvas.getContext('2d') : null;

  // State
  const ap = { idx: 0, playing: false, shuffle: false, repeat: false, muted: false, volume: 0.8, seeking: false };

  // Web Audio API
  let audioCtx = null, analyser = null, dataArray = null, rafId = null, sourceConnected = false;

  function initAudioCtx() {
    if (sourceConnected) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      dataArray = new Uint8Array(analyser.frequencyBinCount); // 32 bins
      const src = audioCtx.createMediaElementSource(apAudioEl);
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      sourceConnected = true;
    } catch (e) {
      console.warn('Web Audio API init failed:', e);
    }
  }

  // ── Visualizer ──────────────────────────────────────────────
  function drawFrame() {
    if (!apCtx2d) return;
    rafId = requestAnimationFrame(drawFrame);
    const W = apCanvas.width;
    const H = apCanvas.height;
    apCtx2d.clearRect(0, 0, W, H);

    // Fade overlay so bars blend into the cover art
    const grad = apCtx2d.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0,   'rgba(15,15,19,0)');
    grad.addColorStop(0.4, 'rgba(15,15,19,0.35)');
    grad.addColorStop(1,   'rgba(15,15,19,0.9)');
    apCtx2d.fillStyle = grad;
    apCtx2d.fillRect(0, 0, W, H);

    if (analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
    } else {
      // Synthetic animation when no audio context
      const t = Date.now() / 280;
      for (let i = 0; i < 32; i++) {
        dataArray[i] = Math.max(0, Math.round(100 + 80 * Math.sin(t + i * 0.5)));
      }
    }

    const count = dataArray.length;
    const barW  = (W / count) - 1;
    for (let i = 0; i < count; i++) {
      const val  = dataArray[i] / 255;
      const barH = Math.max(3, val * H * 0.88);
      apCtx2d.fillStyle = `rgba(99,102,241,${0.45 + val * 0.55})`;
      apCtx2d.fillRect(i * (barW + 1), H - barH, barW, barH);
    }
  }

  function stopVisualizer() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    drawIdleBars();
  }

  function drawIdleBars() {
    if (!apCtx2d) return;
    const W = apCanvas.width, H = apCanvas.height;
    apCtx2d.clearRect(0, 0, W, H);
    const count = 32, barW = (W / count) - 1;
    for (let i = 0; i < count; i++) {
      apCtx2d.fillStyle = 'rgba(99,102,241,0.18)';
      apCtx2d.fillRect(i * (barW + 1), H - 4, barW, 4);
    }
  }

  // ── Utilities ────────────────────────────────────────────────
  function fmtTime(sec) {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  }

  function setRangeFill(el, val, min, max) {
    el.style.setProperty('--val', (((val - min) / (max - min)) * 100).toFixed(1) + '%');
  }

  function setVolume(v) {
    ap.volume = v;
    apAudioEl.volume = v;
    setRangeFill(apVolBar, v, 0, 1);
    const muted = v === 0 || ap.muted;
    apVolIcon.style.display   = muted ? 'none' : '';
    apMutedIcon.style.display = muted ? '' : 'none';
  }

  // ── Track loading ────────────────────────────────────────────
  function loadTrack(idx, autoPlay = false) {
    if (idx < 0 || idx >= TRACKS.length) return;
    const track = TRACKS[idx];
    ap.idx = idx;
    apAudioEl.src = track.src;
    apAudioEl.load();
    apTitle.textContent  = track.title;
    apArtist.textContent = track.artist;
    apCover.src          = track.cover;
    apCover.alt          = `${track.title} — ${track.artist}`;
    apSeekBar.value      = 0;
    setRangeFill(apSeekBar, 0, 0, 100);
    apCurrent.textContent  = '0:00';
    apDuration.textContent = '0:00';
    updatePlaylistActive();
    if (autoPlay) play(); else stopVisualizer();
  }

  // ── Playback ─────────────────────────────────────────────────
  function play() {
    initAudioCtx();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    apAudioEl.play().then(() => {
      ap.playing = true;
      apPlayer.classList.add('playing');
      apPlayIcon.style.display  = 'none';
      apPauseIcon.style.display = '';
      apPlayBtn.setAttribute('aria-label', 'Pause');
      if (!rafId) drawFrame();
    }).catch(err => console.warn('Playback blocked:', err));
  }

  function pause() {
    apAudioEl.pause();
    ap.playing = false;
    apPlayer.classList.remove('playing');
    apPlayIcon.style.display  = '';
    apPauseIcon.style.display = 'none';
    apPlayBtn.setAttribute('aria-label', 'Play');
    stopVisualizer();
  }

  function nextTrack(auto = false) {
    if (ap.repeat && auto) { apAudioEl.currentTime = 0; play(); return; }
    let next;
    if (ap.shuffle) {
      do { next = Math.floor(Math.random() * TRACKS.length); }
      while (next === ap.idx && TRACKS.length > 1);
    } else {
      next = (ap.idx + 1) % TRACKS.length;
    }
    loadTrack(next, true);
  }

  function prevTrack() {
    if (apAudioEl.currentTime > 3) { apAudioEl.currentTime = 0; return; }
    loadTrack((ap.idx - 1 + TRACKS.length) % TRACKS.length, ap.playing);
  }

  // ── Playlist ─────────────────────────────────────────────────
  function buildPlaylist() {
    apPlaylist.innerHTML = '';
    TRACKS.forEach((track, i) => {
      const li = document.createElement('li');
      li.className = 'ap-track';
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === ap.idx));
      li.setAttribute('tabindex', '0');
      li.dataset.idx = i;
      li.innerHTML = `
        <div class="ap-track__index">
          <span class="ap-track__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="ap-track__bars" aria-hidden="true"><span></span><span></span><span></span></span>
        </div>
        <div class="ap-track__info">
          <span class="ap-track__title">${track.title}</span>
          <span class="ap-track__artist">${track.artist}</span>
        </div>
        <span class="ap-track__duration" id="ap-dur-${i}">—</span>
      `;
      li.addEventListener('click', () => {
        if (i === ap.idx) { ap.playing ? pause() : play(); return; }
        loadTrack(i, true);
      });
      li.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.click(); }
      });
      apPlaylist.appendChild(li);
    });

    // Prefetch durations for display
    TRACKS.forEach((track, i) => {
      const tmp = new Audio();
      tmp.preload = 'metadata';
      tmp.src = track.src;
      tmp.addEventListener('loadedmetadata', () => {
        const el = document.getElementById(`ap-dur-${i}`);
        if (el) el.textContent = fmtTime(tmp.duration);
      }, { once: true });
    });
  }

  function updatePlaylistActive() {
    apPlaylist.querySelectorAll('.ap-track').forEach((li, i) => {
      li.setAttribute('aria-selected', String(i === ap.idx));
    });
  }

  // ── Events ───────────────────────────────────────────────────
  apPlayBtn.addEventListener('click', () => ap.playing ? pause() : play());
  apPrevBtn.addEventListener('click', prevTrack);
  apNextBtn.addEventListener('click', () => nextTrack(false));

  apShuffle.addEventListener('click', () => {
    ap.shuffle = !ap.shuffle;
    apShuffle.setAttribute('aria-pressed', String(ap.shuffle));
  });
  apRepeat.addEventListener('click', () => {
    ap.repeat = !ap.repeat;
    apRepeat.setAttribute('aria-pressed', String(ap.repeat));
  });

  apMuteBtn.addEventListener('click', () => {
    ap.muted = !ap.muted;
    apAudioEl.muted = ap.muted;
    apVolIcon.style.display   = ap.muted ? 'none' : '';
    apMutedIcon.style.display = ap.muted ? '' : 'none';
  });

  apVolBar.addEventListener('input', () => {
    const v = parseFloat(apVolBar.value);
    if (ap.muted && v > 0) {
      ap.muted = false;
      apAudioEl.muted = false;
      apVolIcon.style.display   = '';
      apMutedIcon.style.display = 'none';
    }
    setVolume(v);
  });

  // Seek
  apSeekBar.addEventListener('input', () => {
    ap.seeking = true;
    setRangeFill(apSeekBar, apSeekBar.value, 0, 100);
  });
  apSeekBar.addEventListener('change', () => {
    if (isFinite(apAudioEl.duration)) {
      apAudioEl.currentTime = (apSeekBar.value / 100) * apAudioEl.duration;
    }
    ap.seeking = false;
  });

  // Audio element events
  apAudioEl.addEventListener('timeupdate', () => {
    if (ap.seeking || !isFinite(apAudioEl.duration)) return;
    const pct = (apAudioEl.currentTime / apAudioEl.duration) * 100;
    apSeekBar.value = pct;
    setRangeFill(apSeekBar, pct, 0, 100);
    apCurrent.textContent = fmtTime(apAudioEl.currentTime);
  });
  apAudioEl.addEventListener('loadedmetadata', () => {
    apDuration.textContent = fmtTime(apAudioEl.duration);
  });
  apAudioEl.addEventListener('ended', () => nextTrack(true));
  apAudioEl.addEventListener('error', () => {
    console.warn('Audio error — drop .mp3 files in assets/audio/ and update TRACKS in js/app.js');
    pause();
  });

  // Global keyboard shortcuts (Space / Alt+Arrow skip)
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === ' ' && document.activeElement === document.body) {
      e.preventDefault();
      ap.playing ? pause() : play();
    }
    if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); nextTrack(false); }
    if (e.altKey && e.key === 'ArrowLeft')  { e.preventDefault(); prevTrack(); }
  });

  // ── Init ────────────────────────────────────────────────────
  buildPlaylist();
  loadTrack(0);
  setVolume(ap.volume);
  setRangeFill(apVolBar, ap.volume, 0, 1);
  drawIdleBars();
}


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
