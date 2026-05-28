/* ── Loader ── */
(function () {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loaderBar');
  const pct     = document.getElementById('loaderPct');
  const name    = document.getElementById('loaderName');

  let progress = 0;
  name.classList.add('show');

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('out');
        document.body.style.overflow = '';
        triggerHeroLines();
      }, 300);
    }
    bar.style.width = progress + '%';
    pct.textContent = String(Math.floor(progress)).padStart(3, '0');
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* ── Hero title reveal ── */
function triggerHeroLines() {
  document.querySelectorAll('.ht-line').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), i * 120);
  });
  startCounters();
}

/* ── Cursor ── */
const ring  = document.getElementById('cursorRing');
const dot   = document.getElementById('cursorDot');
const label = document.getElementById('cursorLabel');

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});

(function tickCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  label.style.left = rx + 'px';
  label.style.top  = (ry + 28) + 'px';
  requestAnimationFrame(tickCursor);
})();

document.addEventListener('mousedown', () => ring.classList.add('clicked'));
document.addEventListener('mouseup',   () => ring.classList.remove('clicked'));

const hoverEls = document.querySelectorAll('a, button, .proj, .svc, select, input, textarea');
hoverEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.classList.add('hovered');
    const isProject = el.classList.contains('proj');
    label.textContent = isProject ? 'VIEW' : '';
    label.classList.toggle('show', isProject);
  });
  el.addEventListener('mouseleave', () => {
    ring.classList.remove('hovered');
    label.classList.remove('show');
  });
});

/* ── Nav scroll state & active link ── */
const nav      = document.getElementById('nav');
const navTitle = document.getElementById('navTitle');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionNames = { hero: 'Hadrian.my', work: 'Selected Work', about: 'About', contact: 'Contact', services: 'Services', statement: '' };

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);

  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });

  navTitle.textContent = sectionNames[current] || '';
  navTitle.classList.toggle('show', !!sectionNames[current]);

  navLinks.forEach(a => {
    const href = a.getAttribute('href').replace('#','');
    a.classList.toggle('active', href === current);
  });
}, { passive: true });

/* ── Smooth anchor ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' });
  });
});

/* ── Scroll reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } });
}, { threshold: 0.1 });

document.querySelectorAll('.sr').forEach(el => revealObs.observe(el));

/* ── Apply sr class automatically ── */
[
  '.work-header', '.work-header > *',
  '.statement-quote', '.statement-attr',
  '.about-visual', '.about-text > *',
  '.services-header > *', '.svc',
  '.contact-left > *', '.contact-form',
  '.footer-top-row', '.footer-bottom-row'
].forEach((sel, i) => {
  document.querySelectorAll(sel).forEach((el, j) => {
    el.classList.add('sr');
    el.style.setProperty('--sd', ((j * 0.08) + (i % 3) * 0.05) + 's');
  });
});

/* ── Counter animation ── */
function animateCount(el) {
  const target = +el.dataset.target;
  const start  = performance.now();
  const dur    = 1600;
  (function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(ease * target);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  })(performance.now());
}

function startCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { animateCount(el); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

/* ── Timecode on reel ── */
const tc = document.getElementById('timecode');
if (tc) {
  setInterval(() => {
    const d = new Date();
    const h = String(d.getHours()).padStart(2,'0');
    const m = String(d.getMinutes()).padStart(2,'0');
    const s = String(d.getSeconds()).padStart(2,'0');
    const f = String(Math.floor(d.getMilliseconds() / 33)).padStart(2,'0');
    tc.textContent = `${h}:${m}:${s}:${f}`;
  }, 33);
}

/* ── Hero parallax ── */
const heroTitle = document.querySelector('.hero-title');
window.addEventListener('scroll', () => {
  if (!heroTitle) return;
  const y = window.scrollY;
  if (y < window.innerHeight) {
    heroTitle.style.transform = `translateY(${y * 0.15}px)`;
    heroTitle.style.opacity   = String(1 - y / (window.innerHeight * 0.65));
  }
}, { passive: true });

/* ── Horizontal scroll drag (projects track) ── */
(function () {
  const track = document.getElementById('projectsTrack');
  const bar   = document.getElementById('trackBar');
  if (!track || !bar) return;

  let isDown = false, startX, scrollLeft;

  track.addEventListener('mousedown', e => {
    isDown = true;
    track.classList.add('grabbing');
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  document.addEventListener('mouseup',   () => { isDown = false; track.classList.remove('grabbing'); });
  document.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.4;
    track.scrollLeft = scrollLeft - walk;
  });

  track.addEventListener('scroll', () => {
    const pct = track.scrollLeft / (track.scrollWidth - track.clientWidth);
    bar.style.width = (pct * 100) + '%';
  }, { passive: true });

  /* Touch */
  let touchStart = 0;
  track.addEventListener('touchstart', e => { touchStart = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchmove',  e => {
    const diff = touchStart - e.touches[0].clientX;
    track.scrollLeft += diff * 0.8;
    touchStart = e.touches[0].clientX;
  }, { passive: true });
})();

/* ── Project card background tint ── */
document.querySelectorAll('.proj').forEach(card => {
  const col = card.dataset.color;
  if (col) card.style.setProperty('--data-color', col);
});

/* ── Contact form (mock submit) ── */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.cf-submit .btn-cine-text');
    btn.textContent = 'Message Sent ✓';
    form.querySelectorAll('input,textarea,select').forEach(f => f.disabled = true);
  });
}

/* ── Ticker auto-duplicate for seamless loop ── */
(function () {
  const t = document.getElementById('tickerTrack');
  if (!t) return;
  const clone = t.cloneNode(true);
  t.parentNode.appendChild(clone);
  t.style.animationDuration = '30s';
  clone.style.animationDuration = '30s';
})();
