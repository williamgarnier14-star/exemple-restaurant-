// Velora — interactions et animations (aucun JavaScript inline : CSP stricte)
const root = document.documentElement;
root.classList.remove('no-js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Rideau d'ouverture + entrée du hero ---------- */
const intro = document.getElementById('intro');
function startHero() { requestAnimationFrame(() => root.classList.add('is-ready')); }

let seen = false;
try { seen = sessionStorage.getItem('velora-intro') === '1'; } catch (e) { /* stockage indisponible */ }

if (!intro || reduceMotion || seen) {
  if (intro) intro.hidden = true;
  startHero();
} else {
  try { sessionStorage.setItem('velora-intro', '1'); } catch (e) { /* ignore */ }
  const finish = () => {
    if (intro.classList.contains('is-done')) return;
    intro.classList.add('is-done');
    setTimeout(startHero, 250);
    setTimeout(() => { intro.hidden = true; }, 1100);
  };
  setTimeout(finish, 1700);
  intro.addEventListener('click', finish);
}

/* ---------- Header qui se condense ---------- */
const header = document.getElementById('site-header');
const mobileBar = document.getElementById('mobile-bar');
const hero = document.getElementById('accueil');
function onScrollUI() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 40);
  if (mobileBar && hero) mobileBar.classList.toggle('is-visible', y > hero.offsetHeight * 0.6);
}
onScrollUI();

/* ---------- Menu ---------- */
const toggle = document.getElementById('menu-toggle');
const panel = document.getElementById('menu-panel');
const iconMenu = document.getElementById('icon-menu');
const iconClose = document.getElementById('icon-close');
function setMenu(open) {
  panel.classList.toggle('is-open', open);
  iconMenu.classList.toggle('hidden', open);
  iconClose.classList.toggle('hidden', !open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}
toggle.addEventListener('click', () => setMenu(!panel.classList.contains('is-open')));
panel.querySelectorAll('.menu-link').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
document.addEventListener('click', (e) => { if (panel.classList.contains('is-open') && !panel.contains(e.target) && !toggle.contains(e.target)) setMenu(false); });

/* ---------- Apparitions au scroll (textes, images, compteurs) ---------- */
function countUp(el) {
  const target = parseInt(el.dataset.count, 10);
  if (reduceMotion || !target) return;
  const start = performance.now();
  const dur = 1400;
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
}

const revealEls = document.querySelectorAll('.reveal, .img-reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = getComputedStyle(el).getPropertyValue('--delay').trim();
      if (delay) el.style.transitionDelay = delay;
      el.classList.add('is-visible');
      el.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Onglets des menus (clavier compris) ---------- */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab, false));
  tab.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === 'Home') next = tabs[0];
    if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); selectTab(next, true); }
  });
});

/* ---------- Galerie : défilement horizontal piloté par le scroll (ordinateur) ---------- */
const hs = document.querySelector('.hscroll');
const track = document.querySelector('.hscroll-track');
const bar = document.querySelector('.progress-bar');
const desktop = window.matchMedia('(min-width: 1024px)');
let distance = 0;
function sizeGallery() {
  if (!hs || !track) return;
  if (!desktop.matches || reduceMotion) { hs.style.height = ''; track.style.transform = ''; distance = 0; return; }
  distance = Math.max(0, track.scrollWidth - window.innerWidth);
  hs.style.height = `${window.innerHeight + distance}px`;
}
function moveGallery() {
  if (!distance) return;
  const rect = hs.getBoundingClientRect();
  const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
  track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
  if (bar) bar.style.transform = `scaleX(${progress})`;
}

/* ---------- Léger parallaxe sur la citation ---------- */
const parallax = document.querySelector('.parallax');
function moveParallax() {
  if (!parallax || reduceMotion) return;
  const r = parallax.parentElement.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) return;
  const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
  parallax.style.transform = `translate3d(0, ${p * -60}px, 0)`;
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScrollUI(); moveGallery(); moveParallax(); ticking = false; });
}, { passive: true });
window.addEventListener('resize', () => { sizeGallery(); moveGallery(); });
window.addEventListener('load', () => { sizeGallery(); moveGallery(); });
sizeGallery();

/* ---------- Formulaire de réservation (démo) ---------- */
const form = document.getElementById('booking-form');
const success = document.getElementById('form-success');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.elements._gotcha.value) return; // robot détecté
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = Object.fromEntries(new FormData(form));
    const date = d.date ? new Date(`${d.date}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
    success.textContent = `Merci ${d.nom}. Votre demande pour ${d.couverts} personne(s), le ${date} à ${d.heure}, est bien envoyée. Confirmation par e-mail sous 24 heures.`;
    success.classList.add('is-visible');
    form.reset();
  });
}

/* ---------- Année automatique ---------- */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
