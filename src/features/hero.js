import { WA_NUMBER } from '../config.js';
import { flightReady } from './intro.js';
import { reducedMotion } from '../motion.js';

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

let timer;
let ready = false;
let visible = false;
let hovering = false;
const copy = heroSection?.querySelector('.hero-copy');
let finishTurn;

function rotateScene(key) {
  finishTurn?.();
  const previous = copy.cloneNode(true);
  previous.inert = true;
  previous.setAttribute('aria-hidden', 'true');
  previous.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  Object.assign(previous.style, {
    position: 'absolute', top: copy.offsetTop + 'px', left: copy.offsetLeft + 'px',
    width: copy.offsetWidth + 'px', pointerEvents: 'none'
  });
  copy.after(previous);
  updateCopy(scenes[key]);

  // Resolve the artwork pivot into the local coordinates of each text block.
  const art = artGroups[0];
  const origin = getComputedStyle(art).transformOrigin.split(' ').map(parseFloat);
  const start = document.timeline.currentTime;
  const animations = [...artGroups, previous, copy].map(node => {
    const entering = node === copy || node.dataset.artScene === key;
    const isCopy = node === copy || node === previous;
    const frames = {
      rotate: entering ? ['36deg', '0deg'] : ['0deg', '-36deg'],
      opacity: entering ? [0, 1] : [1, 0]
    };
    if (isCopy) {
      const pivot = (origin[0] - node.offsetLeft) + 'px ' + (origin[1] - node.offsetTop) + 'px';
      frames.transformOrigin = [pivot, pivot];
      const opacity = 'var(--hero-opacity, 1)';
      frames.opacity = entering ? ['0', opacity] : [opacity, '0'];
    }
    const animation = node.animate(frames, {
      duration: 1700, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both'
    });
    animation.startTime = start;
    return animation;
  });
  const cleanup = () => {
    if (finishTurn !== cleanup) return;
    animations.forEach(animation => animation.cancel());
    previous.remove();
    finishTurn = null;
  };
  finishTurn = cleanup;
  animations[0].onfinish = cleanup;
}

function scheduleScene() {
  clearTimeout(timer);
  if (!ready || !visible || hovering || document.hidden || reducedMotion.matches) return;
  timer = setTimeout(() => {
    setHeroScene(heroSection.dataset.active === 'immigration' ? 'holidays' : 'immigration');
  }, 7000);
}

function setHeroScene(key) {
  if (!scenes[key]) return;
  scheduleScene();
  if (heroSection?.dataset.active === key) return;
  if (heroSection) heroSection.dataset.active = key;
  artGroups.forEach(el => el.classList.toggle('is-active', el.dataset.artScene === key));
  sceneBtns.forEach((btn) => {
    const active = btn.dataset.sceneBtn === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  if (reducedMotion.matches || !copy || !artGroups.length) {
    finishTurn?.();
    updateCopy(scenes[key]);
  } else {
    rotateScene(key);
  }
}

function updateCopy(s) {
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
  // Keep autoplay running when the cursor is simply parked on the full-screen artwork.
  heroSection.querySelectorAll('#hero-primary-cta, .hero-switcher').forEach(control => {
    const updateHover = event => {
      if (event.pointerType !== 'mouse') return;
      hovering = event.type === 'pointerenter';
      scheduleScene();
    };
    control.addEventListener('pointerenter', updateHover);
    control.addEventListener('pointerleave', updateHover);
  });
  flightReady.then(() => {
    ready = true;
    scheduleScene();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .5;
    scheduleScene();
  }, {threshold: .5}).observe(heroSection);
  document.addEventListener('visibilitychange', scheduleScene);
  reducedMotion.addEventListener('change', scheduleScene);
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
