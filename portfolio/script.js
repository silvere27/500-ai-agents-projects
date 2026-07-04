/* ── Loader ── */
(function () {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loaderBar');
  const pct     = document.getElementById('loaderPct');
  const name    = document.getElementById('loaderName');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let progress = 0;
  name.classList.add('show');
  document.body.style.overflow = 'hidden';

  function finish() {
    loader.classList.add('out');
    document.body.style.overflow = '';
    triggerHeroLines();
  }

  if (reduced) {
    bar.style.width = '100%';
    pct.textContent = '100';
    setTimeout(finish, 200);
    return;
  }

  const interval = setInterval(() => {
    progress += Math.random() * 22 + 6;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(finish, 250);
    }
    bar.style.width = progress + '%';
    pct.textContent = String(Math.floor(progress)).padStart(3, '0');
  }, 70);
})();

/* ── Hero title reveal ── */
function triggerHeroLines() {
  document.querySelectorAll('.ht-line').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), i * 120);
  });
  startCounters();
}

/* ── Cursor (pointer devices only) ── */
const ring  = document.getElementById('cursorRing');
const dot   = document.getElementById('cursorDot');
const label = document.getElementById('cursorLabel');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer) {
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
    label.style.top  = (ry + 32) + 'px';
    requestAnimationFrame(tickCursor);
  })();

  document.addEventListener('mousedown', () => ring.classList.add('clicked'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicked'));

  document.querySelectorAll('a, button, .proj, .svc, select, input, textarea').forEach(el => {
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
} else {
  document.body.classList.add('no-cursor-fx');
}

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

/* ── Mobile menu ── */
(function () {
  const burger = document.getElementById('navBurger');
  const menu   = document.getElementById('mobileMenu');
  if (!burger || !menu) return;

  function setOpen(open) {
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
})();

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
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

/* Apply sr class, then observe — order matters */
[
  '.work-header-left', '.work-desc',
  '.statement-quote', '.statement-attr',
  '.about-visual', '.about-text > *',
  '.services-header > *', '.svc',
  '.contact-left > *', '.contact-form'
].forEach(sel => {
  document.querySelectorAll(sel).forEach((el, j) => {
    el.classList.add('sr');
    el.style.setProperty('--sd', Math.min(j * 0.07, 0.5) + 's');
  });
});

document.querySelectorAll('.sr').forEach(el => revealObs.observe(el));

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

  let isDown = false, dragged = false, startX, scrollLeft;

  track.addEventListener('mousedown', e => {
    isDown = true;
    dragged = false;
    track.classList.add('grabbing');
    startX = e.pageX;
    scrollLeft = track.scrollLeft;
  });
  document.addEventListener('mouseup', () => { isDown = false; track.classList.remove('grabbing'); });
  document.addEventListener('mousemove', e => {
    if (!isDown) return;
    const walk = (e.pageX - startX) * 1.4;
    if (Math.abs(walk) > 6) dragged = true;
    if (dragged) {
      e.preventDefault();
      track.scrollLeft = scrollLeft - walk;
    }
  });
  // A real drag must not fire the link underneath on release
  track.addEventListener('click', e => {
    if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
  }, true);

  const updateBar = () => {
    const max = track.scrollWidth - track.clientWidth;
    bar.style.width = max > 0 ? (track.scrollLeft / max * 100) + '%' : '100%';
  };
  track.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar, { passive: true });
  updateBar();

  // Wheel: translate vertical wheel into horizontal scroll while hovering the track
  track.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // native horizontal scroll
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 0 && e.deltaY < 0;
    const atEnd   = track.scrollLeft >= max - 1 && e.deltaY > 0;
    if (atStart || atEnd) return; // let the page scroll past the edges
    e.preventDefault();
    track.scrollLeft += e.deltaY;
  }, { passive: false });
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

/* ── Pause ticker while hovered ── */
(function () {
  const t = document.getElementById('tickerTrack');
  if (!t) return;
  t.addEventListener('mouseenter', () => { t.style.animationPlayState = 'paused'; });
  t.addEventListener('mouseleave', () => { t.style.animationPlayState = 'running'; });
})();
