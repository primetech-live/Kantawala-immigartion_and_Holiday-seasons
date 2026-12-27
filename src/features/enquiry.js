import { WA_NUMBER } from '../config.js';

// Prefill WhatsApp dropdown
const serviceSelect = document.getElementById('service-select');
document.querySelectorAll('[data-prefill]').forEach((el) => {
  el.addEventListener('click', () => {
    if (serviceSelect && el.dataset.prefill) {
      serviceSelect.value = el.dataset.prefill;
    }
  });
});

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
