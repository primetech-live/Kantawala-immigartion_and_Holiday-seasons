import { gsap, motion } from '../motion.js';

import { WA_NUMBER } from '../config.js';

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
      scrub: .95, invalidateOnRefresh: true, anticipatePin: 1,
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
