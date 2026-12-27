import { gsap, reducedMotion } from '../motion.js';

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
        .to('.intro-world', {scale:1.32, duration:1.2}, 6.1)
        .call(resolve, [], 7.3)
        .fromTo(loader, {clipPath:'inset(0% 0% 0% 0%)'}, {clipPath:'inset(100% 0% 0% 0%)',duration:.8}, 7.3);
    });
  });
}
export const flightReady = launchFlight();
