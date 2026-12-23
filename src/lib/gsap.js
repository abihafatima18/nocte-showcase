import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once, so every module imports the same configured instance.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
