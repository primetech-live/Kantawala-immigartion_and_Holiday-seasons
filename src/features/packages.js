import { gsap, reducedMotion, ScrollTrigger } from '../motion.js';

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
