import { WA_NUMBER } from '../config.js';

const heroSection = document.getElementById('home');
const heroLine1 = document.getElementById('hero-h1-line1');
const heroLine2 = document.getElementById('hero-h1-line2');
const heroLead = document.getElementById('hero-lead');
const heroCta = document.getElementById('hero-primary-cta');
const heroCtaLabel = document.getElementById('hero-cta-label');
const artGroups = Array.from(document.querySelectorAll('[data-art-scene]'));
const sceneBtns = Array.from(document.querySelectorAll('[data-scene-btn]'));

const scenes = {
  holidays: {
    line1: 'Holidays for',
    line2: 'every season.',
    lead: 'Canton Fair 2027, Ayodhya, Vietnam, Dubai, and Bali tours.',
    cta: 'Plan my holiday',
    wa: 'Hello The Holiday Season Vadodara, I would like holiday package details.'
  },
  immigration: {
    line1: 'Work visas &',
    line2: 'passports.',
    lead: 'Get help with your work visa application or passport renewal in Vadodara.',
    cta: 'Start an enquiry',
    wa: 'Hello Kantawala Immigration Vadodara, I would like help with my work visa application or passport renewal.'
  }
};

function setHeroScene(key) {
  if (!scenes[key]) return;
  if (heroSection) heroSection.dataset.active = key;
  artGroups.forEach((el) => el.classList.toggle('is-active', el.dataset.artScene === key));
  sceneBtns.forEach((btn) => {
    const active = btn.dataset.sceneBtn === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  const s = scenes[key];
  if (heroLine1) heroLine1.textContent = s.line1;
  if (heroLine2) heroLine2.textContent = s.line2;
  if (heroLead) heroLead.textContent = s.lead;
  if (heroCtaLabel) heroCtaLabel.textContent = s.cta;
  if (heroCta) {
    heroCta.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(s.wa)}`;
  }
}

sceneBtns.forEach((btn) => {
  btn.addEventListener('click', () => setHeroScene(btn.dataset.sceneBtn));
});

if (heroSection) {
  heroSection.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setHeroScene('immigration');
    if (e.key === 'ArrowRight') setHeroScene('holidays');
  });
}

// Hero scroll fade
const heroScroll = heroSection?.closest('.hero-scroll');
if (heroScroll) {
  let frame = 0;
  let previous = -1;
  const updateEarth = () => {
    frame = 0;
    const bounds = heroScroll.getBoundingClientRect();
    const fadeDistance = bounds.height * 0.35;
    const progress = fadeDistance ? Math.min(1, Math.max(0, -bounds.top / fadeDistance)) : 0;
    if (progress === previous) return;
    previous = progress;
    heroSection.style.setProperty('--hero-opacity', 1 - progress);
    heroSection.classList.toggle('is-leaving', progress >= 1);
  };
  const queueEarth = () => {
    if (!frame) frame = requestAnimationFrame(updateEarth);
  };
  window.addEventListener('scroll', queueEarth, { passive: true });
  window.addEventListener('resize', queueEarth);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', queueEarth);
  updateEarth();
}
