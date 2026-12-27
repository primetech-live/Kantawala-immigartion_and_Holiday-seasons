import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export { gsap, ScrollTrigger, motion, reducedMotion };
