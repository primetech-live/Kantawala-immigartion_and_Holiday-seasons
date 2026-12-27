import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

document.documentElement.classList.add('js');

const WA_NUMBER = '918980177877';

// Mobile nav drawer
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('mobile-nav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Two-slide isolated hero switcher: Holidays <-> Immigration (per IMPLEMENTATION_PROMPT.md)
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


gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const loader = document.querySelector('.flight-loader');
async function launchFlight() {
  if (!loader || loader.hidden || !loader.isConnected) return;
  const skip = loader.querySelector('.intro-skip');
  const controller = new AbortController();
  const options = {signal: controller.signal};
  let intro;
  await new Promise(resolve => {
    const timeout = setTimeout(finish, 9500);
    function finish() {
      clearTimeout(timeout);
      controller.abort();
      intro?.kill();
      loader.remove();
      resolve();
    }
    skip.addEventListener('click', finish, options);
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape' || event.key === 'Tab') finish();
    }, options);
    window.addEventListener('wheel', finish, options);
    loader.addEventListener('touchmove', finish, options);
    reducedMotion.addEventListener('change', finish, options);
    const logos = Array.from(loader.querySelectorAll('.intro-lockup img'));
    Promise.allSettled(logos.map(img => img.decode())).then(() => {
      if (controller.signal.aborted) return;
      intro = gsap.timeline({
        defaults: {ease:'power2.inOut'},
        onUpdate() {loader.style.setProperty('--elapsed', this.progress());},
        onComplete: finish
      });
      intro.from('.intro-ki', {scale:.83, y:22, duration:.68, ease:'power3.out'})
        .from('.intro-city', {yPercent:85, duration:1.15}, 0)
        .from('.intro-earth', {yPercent:24, duration:1.15}, 0)
        .fromTo('.intro-jet', {x:()=>-innerWidth*.6, y:'18vh', rotation:-7, opacity:1},
          {x:()=>innerWidth*1.15, y:'-28vh', duration:1.55, ease:'power1.inOut'}, 2.15)
        .to('.intro-ki', {clipPath:'inset(0% 0% 0% 100%)', opacity:0, duration:.58}, 2.68)
        .to('.intro-city', {rotation:-18, xPercent:-95, opacity:0, duration:1.05}, 2.48)
        .fromTo('.intro-palace', {rotation:18, xPercent:150}, {rotation:0,xPercent:0,opacity:1,duration:1.1}, 2.65)
        .fromTo('.intro-ths', {clipPath:'inset(0% 100% 0% 0%)'}, {clipPath:'inset(0% 0% 0% 0%)',opacity:1,duration:.72}, 2.97)
        .to('.intro-ths', {scale:.65, opacity:0, duration:.55}, 5.86)
        .to('.intro-palace', {yPercent:95, duration:.95}, 5.86)
        .fromTo('.intro-both', {scale:.65}, {scale:1, opacity:1, duration:.75}, 6.14)
        .to('.intro-world', {scale:1.16, duration:1.2}, 6.1)
        .call(resolve, [], 7.3)
        .fromTo(loader, {clipPath:'inset(0% 0% 0% 0%)'}, {clipPath:'inset(0% 0% 100% 0%)',duration:.8}, 7.3);
    });
  });
}
const flightReady = launchFlight();
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const defaults = {duration: 1.32, ease: 'power2.out'};
  if (window.scrollY < 20 && !location.hash) {
    const entrance = gsap.timeline({ defaults, paused: true })
      .from('.nav-shell', { y: -16, opacity: 0 }, 0)
      .from('.hero-earth', { yPercent: 14, opacity: 0, duration: 1.85, clearProps: 'transform,opacity' }, 0)
      .fromTo('.hero-copy h1', {clipPath: 'inset(0 0 100% 0)', y: 16}, {
        clipPath: 'inset(0 0 0% 0)', y: 0, clearProps: 'clipPath,transform'
      }, .08)
      .from('.hero-lead, .hero-cta-row, .hero-switcher button', { y: 16, opacity: 0, stagger: .15, clearProps: 'transform,opacity' }, .46);
    flightReady.finally(() => {
      if (!reducedMotion.matches) entrance.play();
    });
  }


  gsap.to('.hero-copy', {
    yPercent: -24, scale: .94, ease: 'none',
    scrollTrigger: {trigger: '.hero-section', start: 'top top', end: '35% top', scrub: true}
  });

  // Scroll distance drives each timeline in both directions.
  const cleanups = [];
  function stage(selector, compose, end = 'top 32%') {
    gsap.utils.toArray(selector).forEach((root, index) => {
      const find = query => root.querySelectorAll(query);
      const tl = gsap.timeline({
        defaults: {ease: 'power1.inOut', duration: 1},
        scrollTrigger: {
          trigger: root, start: 'top 95%', end, scrub: .85
        }
      });
      compose(tl, find, index, root);
      // Tab navigation must always bring the focused control fully into view.
      const finish = () => {
        tl.scrollTrigger?.kill(false, true);
        tl.progress(1).pause();
      };
      root.addEventListener('focusin', finish, {once: true});
      cleanups.push(() => root.removeEventListener('focusin', finish));
    });
  }
  function rise(tl, nodes, at = 0) {
    tl.fromTo(nodes, {y: 34, opacity: 0}, {y: 0, opacity: 1, stagger: .1, duration: .76}, at);
  }
  stage('.about-intro', (tl, q) => {
    rise(tl, q('.about-label, h2'));
    tl.from(q('.about-story'), {y: 60, opacity: 0}, .25);
  });
  stage('.about-bouquet', (tl, q) => {
    tl.from(q('.bouquet-earth'), {scale: .55, rotation: -35, opacity: 0})
      .from(q('.bouquet-passport'), {xPercent: 60, yPercent: 30, rotation: 12, opacity: 0}, .18)
      .from(q('.bouquet-visa'), {xPercent: -65, yPercent: 45, rotation: -18, opacity: 0}, .27)
      .from(q('.bouquet-ticket'), {yPercent: 75, opacity: 0}, .4)
      .from(q('.bouquet-plane'), {xPercent: -95, yPercent: 75, opacity: 0}, .52);
  }, 'top 32%');
  stage('.portal-panel', (tl, q, i, root) => {
    tl.fromTo(root, {scale: .9, opacity: .15, transformOrigin: i ? 'right center' : 'left center'},
      {scale: 1, opacity: 1, duration: .78});
    tl.fromTo(q('.portal-logo-wrap, .portal-desc, .portal-actions'),
      {y: 38, opacity: 0}, {y: 0, opacity: 1, stagger: .1, duration: .72}, 0)
      .fromTo(q('.portal-scene'), {yPercent: 65, opacity: 0},
        {yPercent: 0, opacity: 1, duration: .9}, .55);
  }, 'top 31%');
  stage('.zone-header', (tl, q) => tl.from(q(':scope > *'), {y: 24, opacity: 0}), 'top 54%');
  stage('.services-head, .fees-head, .journal-head', (tl,q) => rise(tl, q(':scope > *')), 'top 46%');
  stage('.service-card', (tl, q, i) => {
    const beat = innerWidth >= 1024 ? .15 * i : 0;
    tl.from(q('.service-art'), {scale: .45, rotation: i % 2 ? 12 : -12, y: 60, opacity: 0}, beat);
    rise(tl, q('h3, p'), beat + .2);
  });
  stage('.application-section', (tl,q, i, root) => {
    tl.fromTo(q('.obsidian-card'), {clipPath: 'inset(0% 16% 0% 16% round 60px)'},
      {clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .55});
    tl.from(q('.obsidian-arch img'), {scale: 1.23, duration: 1.55}, 0);
    rise(tl, q('h2'), .36);
  }, 'top 26%');
  stage('.feature-list li', (tl,q,i) => {
    const beat = innerWidth >= 768 ? i * .14 : 0;
    tl.from(q('svg'), {rotation: -38, scale: .25, opacity: 0}, beat)
      .from(q('h3, p'), {opacity: 0, y: 36, stagger: .16}, beat + .12);
  }, 'top 43%');
  stage('.obsidian-top .pill-cta, .custom-trip', (tl,q,i,root) => {
    tl.from(root, {opacity: 0, y: 18});
  }, 'top 55%');
  stage('.itineraries', (tl,q,i,root) => {
    tl.from(root, {scale: .92, opacity: .25}, 0);
    tl.from(q('.trip-picker button'), {y: 24, opacity: 0, stagger: .1}, 0)
      .from(q('.trip-detail'), {xPercent: -12, opacity: 0}, .28);
    tl.from(q('.pass-code'), {scaleX: 0, transformOrigin: 'left'}, .36);
  });
  stage('.journal-grid', (tl,q) => {
    tl.from(q('.journal-item'), {y: 95, scale: .85, opacity: 0, stagger: .08});
  }, 'top 50%');
  stage('.inquiry-intro', (tl,q) => {
    rise(tl, q('.desk-label, h2, h2 + p'));
    tl.from(q('.inquiry-media img'), {xPercent: -70, yPercent: 65, opacity: 0}, .18);
  }, 'top 56%');
  stage('.inquiry-form-col', (tl,q) => {
    tl.fromTo(q('.field, .gold-rect-btn, .inquiry-hint'), {y: 22, opacity: 0},
      {y: 0, opacity: 1, stagger: .08});
  }, 'top 62%');
  stage('.footer-intro', (tl,q) => rise(tl, q(':scope > *')), 'clamp(top 48%)');
  stage('.footer-col', (tl,q) => tl.from(q(':scope > *'), {opacity: 0, y: 35, stagger: .1}), 'clamp(top 55%)');
  stage('.footer-pills', (tl,q) => tl.from(q('a'), {opacity: 0, x: -36, stagger: .12}), 'clamp(top 65%)');
  stage('.footer-skyline', (tl,q) => tl.from(q('img'), {yPercent: 55, scale: 1.1, ease:'none'}), 'max');
  return () => cleanups.forEach(remove => remove());
});

const choices = document.querySelectorAll('.trip-picker button');
choices.forEach(choice => choice.addEventListener('click', () => {
  if (choice.getAttribute('aria-pressed') === 'true') return;
  choices.forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-pressed', String(button === choice));
    panel.hidden = button !== choice;
    if (!panel.hidden && !reducedMotion.matches) {
      gsap.fromTo(panel.children, {opacity: 0, y: 12}, {
        opacity: 1, y: 0, duration: .38, stagger: .055, overwrite: true, clearProps: 'opacity,transform'
      });
    }
  });
  ScrollTrigger.refresh();
}));

// Prefill WhatsApp dropdown
const serviceSelect = document.getElementById('service-select');
document.querySelectorAll('[data-prefill]').forEach((el) => {
  el.addEventListener('click', () => {
    if (serviceSelect && el.dataset.prefill) {
      serviceSelect.value = el.dataset.prefill;
    }
  });
});

// Holiday packages / Passport fees toggle
const feeTabs = Array.from(document.querySelectorAll('[data-fee-tab]'));
const feePanels = {
  packages: document.getElementById('fee-panel-packages'),
  passport: document.getElementById('fee-panel-passport')
};

const feeHeading = document.querySelector('#ths-title');
const feeIntro = document.querySelector('.fees-sub');
const feeNote = document.querySelector('.fees-note');
const packageCopy = [feeHeading, feeIntro, feeNote].map(el => el.textContent);
feeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.feeTab;
    if (tab.getAttribute('aria-selected') === 'true') return;
    feeNote.hidden = target !== 'passport';
    const copy = target === 'passport' ? [
      'Passport fees',
      'Select a booklet to ask our team about your application.',
      'These amounts are for reference. Confirm the current fee with Passport Seva before applying.'
    ] : packageCopy;
    [feeHeading, feeIntro, feeNote].forEach((el, index) => { el.textContent = copy[index]; });
    feeTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(feePanels).forEach(([key, panel]) => {
      if (!panel) return;
      const show = key === target;
      panel.classList.toggle('is-hidden', !show);
      panel.hidden = !show;
    });
    if (!reducedMotion.matches) {
      gsap.fromTo(feePanels[target].children, { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: .55, stagger: .09, ease: 'power3.out',
        overwrite: true, clearProps: 'opacity,transform'
      });
    }
    ScrollTrigger.refresh();
  });
});

const gallery = document.getElementById('travel-gallery');
const [previousPost, nextPost] = document.querySelectorAll('.gallery-controls button');
let galleryPin;
const galleryDistance = () => Math.max(0, gallery.scrollWidth - gallery.clientWidth);
function updateGallery() {
  previousPost.disabled = gallery.scrollLeft < 1;
  nextPost.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1;
}
function moveGallery(direction) {
  const offsets = Array.from(gallery.children, item => item.offsetLeft - gallery.firstElementChild.offsetLeft);
  const target = direction > 0
    ? offsets.find(x => x > gallery.scrollLeft + 2)
    : offsets.reverse().find(x => x < gallery.scrollLeft - 2);
  const left = Math.min(galleryDistance(), target ?? (direction > 0 ? galleryDistance() : 0));
  if (galleryPin) {
    seekPost(left);
  } else {
    gallery.scrollTo({left});
  }
}
previousPost.addEventListener('click', () => moveGallery(-1));
nextPost.addEventListener('click', () => moveGallery(1));
gallery.addEventListener('scroll', updateGallery, { passive: true });
window.addEventListener('resize', updateGallery);
updateGallery();


function seekPost(left) {
  const progress = Math.min(1, left / (galleryDistance() || 1));
  window.scrollTo({top: galleryPin.start + progress * (galleryPin.end - galleryPin.start), behavior:'smooth'});
}
motion.add('(min-width: 960px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)', () => {
  const section = gallery.closest('.journal');
  section.classList.add('is-guided');
  const tween = gsap.fromTo(gallery, {scrollLeft: 0}, {
    scrollLeft: galleryDistance, ease: 'none',
    scrollTrigger: {
      trigger: gallery.parentElement, pin: true,
      start: () => {
        const headerHeight = gallery.getBoundingClientRect().top - gallery.parentElement.getBoundingClientRect().top;
        const centeredTop = (window.innerHeight - gallery.offsetHeight) / 2 + 48;
        return 'top ' + Math.min(108, Math.round(centeredTop - headerHeight)) + 'px';
      },
      end: () => '+=' + Math.max(1, galleryDistance()),
      scrub: .65, invalidateOnRefresh: true, anticipatePin: 1,
      onRefresh: updateGallery
    }
  });
  galleryPin = tween.scrollTrigger;
  const focusPost = event => {
    if (event.target.matches(':focus-visible') && event.target.closest('.journal-item')) {
      seekPost(event.target.closest('.journal-item').offsetLeft);
    }
  };
  gallery.addEventListener('focusin', focusPost);
  return () => {
    galleryPin = null;
    section.classList.remove('is-guided');
    gallery.removeEventListener('focusin', focusPost);
    updateGallery();
  };
});
document.fonts.ready.then(() => ScrollTrigger.refresh());
// Late-loading artwork can move the gallery after its pin was measured.
let refreshFrame;
const layoutObserver = new ResizeObserver(() => {
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
});
document.querySelectorAll('.brands-portal, .world-kantawala, .fees-section, .inquiry-wrap, .footer-card')
  .forEach(section => layoutObserver.observe(section));

// Official Instagram Embed Modal
const igModal = document.getElementById('ig-modal');
const igModalTitle = document.getElementById('ig-modal-title');
const igModalIframe = document.getElementById('ig-modal-iframe');
const igModalExt = document.getElementById('ig-modal-ext');
const igModalWa = document.getElementById('ig-modal-wa');
const igModalClose = document.getElementById('ig-modal-close');

document.querySelectorAll('[data-embed]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!igModal || !igModalIframe) return;
    const title = btn.dataset.title || 'Instagram post';
    if (igModalTitle) igModalTitle.textContent = title;
    igModalIframe.src = btn.dataset.embed || '';
    if (igModalExt) {
      igModalExt.href = btn.dataset.url || 'https://www.instagram.com/kantawalaimmigration.vadodara/';
    }
    if (igModalWa) {
      igModalWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        `Hello Kantawala Immigration & The Holiday Season Vadodara, I saw "${title}" on Instagram and would like details.`
      )}`;
    }
    igModal.showModal();
  });
});

function closeIgModal() {
  if (!igModal) return;
  igModal.close();
  if (igModalIframe) igModalIframe.src = 'about:blank';
}
if (igModalClose) igModalClose.addEventListener('click', closeIgModal);
if (igModal) {
  igModal.addEventListener('click', (e) => {
    if (e.target === igModal) closeIgModal();
  });
  igModal.addEventListener('close', () => {
    if (igModalIframe) igModalIframe.src = 'about:blank';
  });
}

// WhatsApp forms
const waForm = document.getElementById('wa-composer');
if (waForm) {
  waForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = serviceSelect?.value || 'Visa or holiday enquiry';
    const note = (document.getElementById('destination-input')?.value || '').trim();
    const name = (document.getElementById('name-input')?.value || '').trim();
    const parts = ['Hello Kantawala Immigration & The Holiday Season Vadodara.'];
    if (name) parts.push(`Name: ${name}.`);
    parts.push(`Enquiry: ${service}.`);
    if (note) parts.push(`Destination / Note: ${note}.`);
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(parts.join(' '))}`,
      '_blank',
      'noopener,noreferrer'
    );
  });
}

const footerForm = document.getElementById('footer-wa-form');
if (footerForm) {
  footerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = (document.getElementById('footer-note')?.value || '').trim();
    const msg = note
      ? `Hello Kantawala Immigration & The Holiday Season Vadodara. I am interested in: ${note}.`
      : 'Hello Kantawala Immigration & The Holiday Season Vadodara, please share details.';
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  });
}
