import { gsap, motion, reducedMotion, ScrollTrigger } from '../motion.js';

import { flightReady } from './intro.js';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Smooth wheel input on desktop while preserving native touch momentum.
motion.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
  const scroll = new Lenis({
    lerp: .075,
    wheelMultiplier: .78,
    allowNestedScroll: true
  });
  const tick = seconds => scroll.raf(seconds * 1000);
  scroll.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    scroll.destroy();
  };
});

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
    scrollTrigger: {trigger: '.hero-section', start: 'top top', end: '42% top', scrub: .55}
  });

  // Scroll distance drives each timeline in both directions.
  const cleanups = [];
  function stage(selector, compose, end = 'top 32%') {
    gsap.utils.toArray(selector).forEach((root, index) => {
      const find = query => root.querySelectorAll(query);
      const tl = gsap.timeline({
        defaults: {ease: 'power1.inOut', duration: 1},
        scrollTrigger: {
          trigger: root, start: 'top 97%', end, scrub: 1.2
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
    tl.fromTo(nodes, {y: 48, opacity: 0}, {y: 0, opacity: 1, stagger: .13, duration: .76}, at);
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

document.fonts.ready.then(() => ScrollTrigger.refresh());
// Late-loading artwork can move the gallery after its pin was measured.
let refreshFrame;
const layoutObserver = new ResizeObserver(() => {
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
});
document.querySelectorAll('.brands-portal, .world-kantawala, .fees-section, .inquiry-wrap, .footer-card')
  .forEach(section => layoutObserver.observe(section));
