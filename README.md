# Kantawala Immigration × The Holiday Season

Single-page Vite site with HTML, CSS, JavaScript and GSAP.

Run `npm ci` after cloning, then `npm run dev`. Use `npm run build`
to generate `dist/` and `npm run preview` to serve it locally.

## Where to edit

| Task | Files |
| --- | --- |
| Copy, links, office details and package data | `index.html` |
| Startup order | `src/main.js` |
| WhatsApp messages and service prefill | `src/features/enquiry.js` |
| Intro and slide switcher | `src/features/intro.js`, `src/features/hero.js` |
| Scroll timelines and GSAP setup | `src/features/scroll.js`, `src/motion.js` |
| Gallery, Instagram dialog and horizontal pinning | `src/features/gallery.js` |
| Package picker and passport tabs | `src/features/packages.js` |
| Mobile menu | `src/features/navigation.js` |
| CSS import order | `src/styles.css` |
| Colours, typography and defaults | `src/styles/base.css` |
| Individual sections | Matching files in `src/styles/` |
| Shared sizing and responsive overrides | `src/styles/layout.css`, `src/styles/breakpoints.css` |
| Published images | `public/images/` |
| Source artwork and brand palettes | `design/originals/` |

`src/config.js` holds the number for JavaScript-generated WhatsApp links.
When changing it, also update the static links and displayed number in `index.html`.
The initial Holidays slide appears in both `index.html` and `src/features/hero.js`.

Keep WebP assets for the live site under `public/images/` and original artwork
under `design/` so Vite and Docker exclude originals from deployment.
The next build replaces `dist/`.
